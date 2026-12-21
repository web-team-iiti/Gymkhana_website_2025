"use client";
import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";

const ROLES = [
  { key: "student", label: "Student", color: "#1e6fb8", hint: "Students see their PORs, clubs and IBCC details." },
  { key: "club", label: "Club head", color: "#1f7a4d", hint: "Club heads file proposals, upload bills and manage members and inventory." },
  { key: "gs", label: "Council / GS", color: "#6b3fa0", hint: "Secretaries approve proposals, verify PORs and run events." },
  { key: "office", label: "Office", color: "#a66a00", hint: "The office, ADOSA and DOSA review files, budgets and bills." },
];
import {
  FaArrowLeft,
  FaExclamationCircle,
  FaSpinner,
} from "react-icons/fa";

const LoginContent = () => {
  const reduce = useReducedMotion();
  const searchParams = useSearchParams();

  const [isLoading, setIsLoading] = useState(false);
  const [role, setRole] = useState("club");
  const activeRole = ROLES.find((r) => r.key === role);

  // Detect error from NextAuth redirect (e.g., AccessDenied)
  const authError = searchParams.get("error");
  const errorMessage =
    authError === "AccessDenied"
      ? "Access denied. Only pre-registered @iiti.ac.in accounts are allowed."
      : authError
        ? "Authentication failed. Please try again."
        : "";

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      // signIn("google") redirects to Google's OAuth page
      // After Google auth, NextAuth signIn callback runs (checks DB + role)
      // On success: redirected to /dashboard (then middleware handles role-based routing)
      // On failure: redirected to /login?error=AccessDenied
      await signIn("google", { callbackUrl: "/dashboard" });
    } catch (err) {
      console.error("Google Sign-In Error:", err);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-[100dvh] flex-col bg-pale font-sans text-ink">
      {/* Slim header */}
      <header className="bg-navy text-white">
        <div className="container-site flex h-[3.25rem] items-center justify-between text-sm">
          <Link href="/" className="inline-flex items-center gap-2 font-semibold hover:underline underline-offset-4">
            <FaArrowLeft aria-hidden="true" size={12} /> Back to Students&apos; Gymkhana
          </Link>
          <a
            href="https://www.iiti.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-xs tracking-wide text-white/90 hover:underline underline-offset-4 sm:inline"
          >
            Indian Institute of Technology Indore <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <div className="grid flex-1 lg:grid-cols-[43%_57%]">
        {/* Brand side (Figma "Login brand side" option A): campus photo from the
            iiti.ac.in landing video, navy scrim, headline and feature chips. */}
        <section className="relative hidden overflow-hidden bg-navy text-white lg:flex lg:flex-col lg:justify-end">
          <motion.img
            src="/images/campus/iiti-campus-aerial.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
            initial={reduce ? false : { scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "easeOut" }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-navy/10 via-navy/45 to-navy/95" />
          <div className="relative p-14 pb-20">
            <motion.p
              className="eyebrow text-white/85"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Students&apos; Gymkhana portal
            </motion.p>
            <motion.p
              className="mt-3 max-w-md text-[2.25rem] font-bold leading-[1.15] tracking-tight"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              One place for proposals, bills, inventory and club members.
            </motion.p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {["Proposals", "Bills", "Inventory", "Members"].map((chip, i) => (
                <motion.li
                  key={chip}
                  className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm"
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.07 }}
                >
                  {chip}
                </motion.li>
              ))}
            </ul>
            <p className="mt-8 text-[11px] text-white/60">Photo: IIT Indore campus, from iiti.ac.in</p>
          </div>
        </section>

        {/* Form area */}
        <main className="flex items-center justify-center px-4 py-12">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="w-full max-w-[29rem] rounded-xl border border-line bg-white p-8 shadow-[0_16px_40px_rgba(7,35,75,0.10)] sm:p-9"
          >
            <Image
              src="/main_logo.png"
              alt="Students' Gymkhana logo"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full bg-pale object-contain p-1"
            />
            <p className="eyebrow mt-5 text-brand">Students&apos; Gymkhana</p>
            <h1 className="mt-1 text-[2.1rem] font-bold leading-tight tracking-tight">Portal login</h1>
            <p className="mt-2 text-sm leading-6 text-muted">
              Choose who you are, then sign in with your institute Google account.
            </p>

            {/* Role segmented control (Figma "Sign-in card" option A).
                It only explains what each role can do: the real role still comes
                from your account on the server, exactly as before. */}
            <div role="tablist" aria-label="I am signing in as" className="relative mt-6 grid grid-cols-4 rounded-lg bg-pale p-1">
              {ROLES.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  role="tab"
                  aria-selected={role === r.key}
                  onClick={() => setRole(r.key)}
                  className={`relative z-10 rounded-md px-1 py-2.5 text-xs font-semibold transition-colors sm:text-[13px] ${role === r.key ? "text-ink" : "text-muted hover:text-ink"}`}
                >
                  {role === r.key && (
                    <motion.span
                      layoutId="role-thumb"
                      className="absolute inset-0 -z-10 rounded-md bg-white shadow-[0_2px_6px_rgba(7,35,75,0.12)]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  {r.label}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={role}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-3 flex items-center gap-3 rounded-lg p-3 text-[13px] leading-5 text-ink"
                style={{ background: `color-mix(in srgb, ${activeRole.color} 9%, white)` }}
              >
                <span className="h-9 w-[3px] shrink-0 rounded" style={{ background: activeRole.color }} />
                {activeRole.hint}
              </motion.div>
            </AnimatePresence>

            {/* ERROR MESSAGE */}
            {errorMessage && (
              <div role="alert" className="mt-5 flex items-center gap-2 rounded-[3px] border border-cult/30 bg-cult/5 p-3 text-xs text-cult">
                <FaExclamationCircle className="shrink-0" aria-hidden="true" />
                {errorMessage}
              </div>
            )}

            {/* GOOGLE SIGN-IN BUTTON */}
            <button
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className={`btn btn-primary mt-5 h-12 w-full rounded-lg transition-transform active:scale-[0.99] ${isLoading ? "cursor-not-allowed opacity-70" : ""}`}
            >
              {isLoading ? (
                <>
                  <FaSpinner className="animate-spin" aria-hidden="true" /> Redirecting to Google...
                </>
              ) : (
                <>
                  <span className="flex h-6 w-6 items-center justify-center rounded-[2px] bg-white p-1">
              <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="h-4 w-4" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                <path fill="none" d="M0 0h48v48H0z"></path>
              </svg>
                  </span>
                  Sign in with Google <span aria-hidden="true">↗</span>
                </>
              )}
            </button>

            {/* DOMAIN INFO */}
            <p className="mt-4 text-xs text-muted">
              Only <span className="font-semibold text-ink">@iiti.ac.in</span> accounts are allowed.{" "}
              <Link href="/contact" className="font-semibold text-brand hover:underline">Need help?</Link>
            </p>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

const Login = () => {
  return (
    <React.Suspense fallback={<div className="flex h-screen items-center justify-center bg-pale text-ink">Loading...</div>}>
      <LoginContent />
    </React.Suspense>
  );
};

export default Login;