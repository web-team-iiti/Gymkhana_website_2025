<div align="center">

# 🏛️ Student's Gymkhana — IIT Indore

### The web platform for student governance and campus life

</div>

This repository holds the Student's Gymkhana website: a public site (councils, clubs, events, IBCC leaderboard) plus role-based dashboards for the GS, club heads, Office, ADOSA, DOSA and IBCC contingent leaders.

**All the code is in the [`gymkhana_website/`](gymkhana_website/) folder.**
➡️ **Read [`gymkhana_website/README.md`](gymkhana_website/README.md)** for the full guide: setup, environment variables, roles, workflows, API list and database schema.

## Quick start

```bash
git clone https://github.com/web-team-iiti/Gymkhana_website_2025.git
cd Gymkhana_website_2025/gymkhana_website
npm ci
# create gymkhana_website/.env (see the full README for the variables)
npm run dev
```

Then open <http://localhost:3000> and sign in with an `@iiti.ac.in` Google account that has been added to the `users` table.

## Where things are

| You want to… | Look in |
|---|---|
| Change a public page | `gymkhana_website/app/(public)/` |
| Change a dashboard | `gymkhana_website/app/(protected)/dashboard/<role>/` |
| Change who can access what | `gymkhana_website/config/roles.js` and `gymkhana_website/middleware.js` |
| Change login rules | `gymkhana_website/auth.js` |
| Add or change an API | `gymkhana_website/app/api/` |

## Tech stack

Next.js 15 · React 19 · Tailwind CSS 4 · Auth.js (Google sign-in) · PostgreSQL · Supabase Storage

---

<div align="center">

Developed and maintained by the **Web Team, IIT Indore** · **Built with ❤️**

</div>
