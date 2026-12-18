import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { authConfig } from "@/auth.config";
import { query } from "@/config/db";

// Only real @iiti.ac.in addresses may sign in.
const INSTITUTE_EMAIL = /^[^@\s]+@iiti\.ac\.in$/;

// How often (in seconds) a logged-in user's role/club/contingent is re-read
// from the database. Keeps role changes and removals effective quickly.
const ROLE_REFRESH_SECONDS = 5 * 60;

/**
 * Loads a user's role plus their club (club heads) and contingent
 * (contingent leaders) from the database. Returns null if the user
 * no longer exists.
 */
async function loadUserScope(email) {
    const result = await query(
        "SELECT id, role FROM users WHERE LOWER(email) = LOWER($1)",
        [email]
    );
    const dbUser = result.rows[0];
    if (!dbUser) return null;

    let club = null;
    if (dbUser.role === "club_head") {
        const clubRes = await query(
            "SELECT club_id, club_name, category FROM clubs WHERE club_head_id = $1",
            [dbUser.id]
        );
        club = clubRes.rows[0] || null;
    }

    let contingent = null;
    if (dbUser.role === "contingent_leader") {
        const contingentRes = await query(
            `SELECT c.id, c.name
             FROM ibcc_contingents c
             JOIN ibcc_contingent_leaders cl ON c.id = cl.contingent_id
             WHERE cl.user_id = $1`,
            [dbUser.id]
        );
        contingent = contingentRes.rows[0] || null;
    }

    return {
        id: dbUser.id,
        role: dbUser.role,
        club_id: club?.club_id || null,
        club_name: club?.club_name || null,
        club_category: club?.category || null,
        contingent_id: contingent?.id || null,
        contingent_name: contingent?.name || null,
    };
}

export const { handlers, signIn, signOut, auth } = NextAuth({
    ...authConfig,
    providers: [
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
    ],
    callbacks: {
        ...authConfig.callbacks,

        // 1. SIGN-IN GATE: runs before a session is created
        async signIn({ user, profile }) {
            try {
                // Normalise so look-alike Unicode characters can't sneak past the domain check
                const email = user.email?.normalize("NFKC").trim().toLowerCase();

                // Rule 1: only verified @iiti.ac.in Google accounts
                if (!email || !INSTITUTE_EMAIL.test(email)) return false;
                if (profile && profile.email_verified === false) return false;

                // Rule 2: only users already registered in the database
                const scope = await loadUserScope(email);
                if (!scope) return false;

                // Pass DB data on to the jwt callback
                user.email = email;
                Object.assign(user, scope);
                return true;
            } catch (error) {
                console.error("SignIn Callback Error:", error);
                return false;
            }
        },

        // 2. JWT: store DB data in the token and refresh it every few minutes,
        // so a changed or removed role takes effect without waiting for logout.
        async jwt({ token, user }) {
            const now = Math.floor(Date.now() / 1000);

            if (user) {
                Object.assign(token, {
                    email: user.email,
                    id: user.id,
                    role: user.role,
                    club_id: user.club_id,
                    club_name: user.club_name,
                    club_category: user.club_category,
                    contingent_id: user.contingent_id,
                    contingent_name: user.contingent_name,
                    scopeRefreshedAt: now,
                });
                return token;
            }

            if (!token.scopeRefreshedAt || now - token.scopeRefreshedAt > ROLE_REFRESH_SECONDS) {
                try {
                    const scope = await loadUserScope(token.email);
                    if (!scope) return null; // user was removed: end the session
                    Object.assign(token, scope, { scopeRefreshedAt: now });
                } catch (error) {
                    // DB hiccup: keep the existing token rather than logging everyone out
                    console.error("JWT refresh error:", error);
                }
            }
            return token;
        },
    },
});
