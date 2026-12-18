<div align="center">

# 🏛️ Student's Gymkhana — IIT Indore

### The web platform for student governance and campus life

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

</div>

---

## 📋 Contents

1. [What this project is](#-what-this-project-is)
2. [Quick start (run it on your laptop)](#-quick-start)
3. [Environment variables](#-environment-variables)
4. [How login works](#-how-login-works)
5. [Roles and dashboards](#-roles-and-dashboards)
6. [How access control works](#-how-access-control-works)
7. [Main workflows](#-main-workflows)
8. [Project structure](#-project-structure)
9. [API endpoints](#-api-endpoints)
10. [Database schema](#️-database-schema)
11. [Common tasks](#-common-tasks)
12. [Troubleshooting](#-troubleshooting)
13. [Contributing](#-contributing)

---

## 🔍 What this project is

The official website of the Student's Gymkhana, IIT Indore. It has two halves:

- **Public website.** Anyone can visit it. It has the home page, councils, clubs, events, members, the constitution, the IBCC leaderboard and schedule, and contact details.
- **Dashboards.** Only signed-in users can open them. Each role (GS, club head, Office, ADOSA, DOSA, and so on) gets its own dashboard for proposals, inventory, bills, events, achievements, club members and IBCC scoring.

| Layer | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org/) (App Router, Turbopack) with [React 19](https://react.dev/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| Login | [Auth.js / NextAuth v5](https://authjs.dev/) with **Google sign-in** |
| Database | [PostgreSQL](https://www.postgresql.org/) via the `pg` driver (hosted on Supabase) |
| File storage | [Supabase Storage](https://supabase.com/storage) (proposal PDFs, bills, event and achievement images) |
| Visual effects | [Three.js](https://threejs.org/), [OGL](https://oframe.github.io/ogl/), [Motion](https://motion.dev/) |
| PDF generation | [pdf-lib](https://pdf-lib.js.org/) (POR certificates) |
| Icons | [React Icons](https://react-icons.github.io/react-icons/) |

---

## 🚀 Quick start

You need:

- **Node.js 20 or newer** (check with `node -v`)
- Access to the project's **PostgreSQL database** (the `DATABASE_URL`)
- Access to the **Supabase project** (for file uploads)
- A **Google OAuth client** (for sign-in). See [How login works](#-how-login-works).

```bash
# 1. Get the code
git clone https://github.com/web-team-iiti/Gymkhana_website_2025.git
cd Gymkhana_website_2025/gymkhana_website

# 2. Install packages (use `npm ci` so you get the exact versions in package-lock.json)
npm ci

# 3. Create your environment file (see the next section for what goes in it)
#    Create a file called .env in this folder and fill in the values.

# 4. Start the dev server
npm run dev
```

Open <http://localhost:3000>. Click **Login** and sign in with your `@iiti.ac.in` Google account. Your email must already be in the `users` table (see [Add a new user](#add-a-new-user)).

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Builds for production. **Needs a working `DATABASE_URL`**, because some public pages read the database at build time. |
| `npm start` | Runs the production build |

---

## 🔐 Environment variables

Put these in `gymkhana_website/.env`. That file is git-ignored. **Never commit it**, because it contains secrets.

| Variable | Required | What it is |
|---|---|---|
| `DATABASE_URL` | ✅ | PostgreSQL connection string, e.g. `postgresql://user:password@host:5432/postgres` |
| `AUTH_SECRET` | ✅ | Random secret that signs login sessions. Generate one with `npx auth secret` or `openssl rand -base64 32`. |
| `AUTH_URL` | ✅ in production | The site's public URL, e.g. `https://gymkhana.iiti.ac.in`. Use `http://localhost:3000` locally. |
| `GOOGLE_CLIENT_ID` | ✅ | From your Google Cloud OAuth client |
| `GOOGLE_CLIENT_SECRET` | ✅ | From your Google Cloud OAuth client |
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | ✅ | Supabase service-role key. **Server-only.** Never expose it to the browser or prefix it with `NEXT_PUBLIC_`. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | optional | Supabase public anon key |

Example:

```env
DATABASE_URL=postgresql://user:password@host:5432/postgres
AUTH_SECRET=paste-a-long-random-string-here
AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=xxxxxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=xxxxxxxx
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

---

## 🔑 How login works

Login uses **Google sign-in only**. There are no passwords. The rules live in `auth.js`:

1. The Google account must be a **verified `@iiti.ac.in` address**.
2. The email must already exist in the **`users` table**. Unknown emails are refused, even from IIT Indore.
3. On sign-in, the user's `role` (and their club or contingent, if they have one) is read from the database and stored in the session.
4. Every **5 minutes** the role is re-read from the database. If you change someone's role or delete them, it takes effect within 5 minutes. They don't need to log out.

**Google OAuth setup:** in Google Cloud Console, create an *OAuth client ID* of type *Web application*. Add this **Authorised redirect URI**:
`http://localhost:3000/api/auth/callback/google` (and the same path on your production domain).

---

## 👥 Roles and dashboards

The `role` column in `users` decides what a person can see. Role names are defined in **one place: `config/roles.js`**.

| Role (`users.role`) | Who | Dashboard | What they can do |
|---|---|---|---|
| `student` | Any student | `/dashboard/student` | Download their verified POR (Position of Responsibility) certificate |
| `club_head` | Club secretary/head | `/dashboard/club_head` | Add/remove club members and set their tenure, manage projects (technical clubs), edit their club's IBCC events, view club inventory |
| `gs_snt` | General Secretary (S&T), the main GS portal | `/dashboard/general_secretary` | Create proposals, verify club members' PORs, manage events, achievements, inventory and bills, manage IBCC events and contingents |
| `gs_cult` | General Secretary (Cultural) | `/dashboard/gs_cult` | IBCC: manage events and contingents, submit and manage scores, resolve contentions |
| `contingent_leader` | IBCC contingent leader | `/dashboard/contingent_leader` | See their contingent's scores and raise contentions |
| `office` | Gymkhana office | `/dashboard/office` | First review of proposals; view inventory and bills |
| `adosa` | ADOSA | `/dashboard/adosa` | Second review of proposals; view inventory and bills |
| `dosa` (and `admin`) | DOSA | `/dashboard/dosa` | Final approval of proposals, archive; view inventory and bills |

Going to `/dashboard` sends each user to their own dashboard automatically.

---

## 🛡 How access control works

Access is checked in **three layers**. If you add a page or API, make sure the right layer covers it.

1. **`middleware.js`** runs before every `/dashboard/*` page and `/api/*` request. If you're not logged in, it sends you to `/login`. If you open another role's dashboard, it sends you back to your own. The mapping of folder to roles is `DASHBOARD_ACCESS` in `config/roles.js`.
2. **A `layout.js` in each role folder** (e.g. `app/(protected)/dashboard/dosa/layout.js`) calls `requireRole(...)` from `config/requireRole.js`. This is a second check on the server, so a page stays protected even if the middleware is misconfigured.
3. **Every API route and server action checks the role itself**, e.g. `if (session.user.role !== "gs_snt") return 401`. Middleware does **not** block API calls by role, so **never skip this check** in a new route. Where data belongs to a club or contingent, the route also checks that it belongs to *your* club or contingent.

---

## 🔄 Main workflows

### Proposal approval

```
GS creates proposal (PDF, max 5 MB)
        │
        ▼
 OFFICE_REVIEW ──office: FORWARD──▶ ADOSA_REVIEW ──adosa: FORWARD──▶ DOSA_REVIEW ──dosa: APPROVE──▶ APPROVED
        │                                │                                 │
        └──── any reviewer: REVERT ──────┴──▶ NEEDS_CORRECTION (GS edits & resubmits → back to OFFICE_REVIEW)
        └──── any reviewer: REJECT ──────────▶ REJECTED
```

Each reviewer can only act while the proposal is at **their** stage (enforced in `app/api/proposals/update/route.js`). Every step is recorded in `proposal_logs`, which drives the timeline on the proposal page.

### Club member (POR) verification

1. A **club head** adds a member by email. The member's status is `PENDING`.
2. The club head sets the **tenure dates**. Status becomes `TENURE_ADDED`.
3. The **GS (gs_snt)** approves or rejects it on *Verify PORs*. Status becomes `APPROVED` or `REJECTED`.
4. The **student** can then download their POR certificate PDF from `/dashboard/student`.

### IBCC (Inter-Batch Cultural Championship)

- GS (S&T or Cult) creates **events** and **contingents**, and adds contingent leaders by email. Only students can be made contingent leaders, so staff and GS accounts are never overwritten.
- Club heads can edit IBCC events assigned to their club.
- GS Cult submits **scores** (with an optional judging sheet).
- Contingent leaders can raise a **contention** on their own contingent's score. GS resolves it.
- The public **leaderboard** and **schedule** are at `/ibcc/leaderboard` and `/ibcc/schedule`.

---

## 📁 Project structure

```
gymkhana_website/
├── app/
│   ├── (auth)/login/              # Login page
│   ├── (public)/                  # Public website (no login needed)
│   │   ├── page.js                # Home page
│   │   ├── club/                  # cultural / sports / technical club pages
│   │   ├── councils/              # Councils list + [id] detail
│   │   ├── events/                # Events list + [eventId] detail
│   │   ├── ibcc/                  # IBCC leaderboard & schedule
│   │   ├── members/, contact/, constitution/, dev-team/
│   ├── (protected)/               # Everything that needs login
│   │   ├── layout.js              # Login check + sidebar
│   │   └── dashboard/
│   │       ├── page.js            # Sends each user to their own dashboard
│   │       ├── general_secretary/ # gs_snt   (each role folder has a layout.js role check)
│   │       ├── gs_cult/           # gs_cult
│   │       ├── club_head/         # club_head
│   │       ├── contingent_leader/ # contingent_leader
│   │       ├── office/ adosa/ dosa/
│   │       └── student/           # student
│   ├── api/                       # API routes (see table below)
│   ├── layout.js                  # Root layout (fonts, session provider)
│   └── globals.css
├── components/                    # Reusable UI (Navbar, Sidebar, forms, 3D backgrounds, ibcc/ ...)
├── config/
│   ├── roles.js                   # ⭐ Role names + which role can open which dashboard
│   ├── requireRole.js             # Server helper used by role layouts
│   ├── uploads.js                 # PDF upload validation
│   ├── db.js                      # PostgreSQL connection pool + query()
│   └── supabase.js                # Supabase storage client (server-side)
├── context/AuthProvider.jsx       # Makes the session available to client components
├── auth.js                        # Login rules (Google, @iiti.ac.in, DB lookup, role refresh)
├── auth.config.js                 # Login page paths + session shape
├── middleware.js                  # Login + role redirects for /dashboard
├── next.config.mjs                # Security headers
└── public/                        # Images and static files
```

---

## 🔌 API endpoints

All routes are under `app/api/`. "Who" is the role the route requires.

| Endpoint | Method | Who | Purpose |
|---|---|---|---|
| `/api/auth/*` | — | anyone | Auth.js sign-in / sign-out / session |
| `/api/proposals/create` | POST | `gs_snt` | Submit a proposal PDF |
| `/api/proposals/edit` | PUT | creator | Fix and resubmit a proposal that is in `NEEDS_CORRECTION` |
| `/api/proposals/update` | POST | `office`, `adosa`, `dosa` | Forward / approve / revert / reject at your stage |
| `/api/events/create` | POST | `gs_snt` | Create an event (with images) |
| `/api/events/update` | PUT | `gs_snt` | Edit an event |
| `/api/events/[id]` | GET | anyone | Event details |
| `/api/achievements/create` | POST | `gs_snt` | Add a council achievement |
| `/api/achievements/[id]/edit` | PUT | `gs_snt` | Edit an achievement |
| `/api/achievements/[id]` | DELETE | `gs_snt` | Delete an achievement |
| `/api/inventory/add` · `edit` · `consume` · `delete` | POST · PUT · PUT · DELETE | `gs_snt` | Manage master inventory |
| `/api/bills/upload` · `delete` | POST · DELETE | `gs_snt` | Manage the bill repository |
| `/api/club/[clubId]/projects` | GET / POST | anyone / `club_head` (own club) | List / add club projects |
| `/api/club/projects/[projectId]` | PATCH / DELETE | own club head, `gs_snt`, `office`, `adosa`, `dosa` | Update status / delete a project |
| `/api/club/add-tenure/[memberId]` | POST | `club_head` (own club) | Set a member's tenure (sends them for GS approval) |
| `/api/club/approve/[memberId]` · `reject/[memberId]` | POST | `gs_snt` | Approve / reject a member's POR |
| `/api/club/remove-members/[memberId]` | DELETE | `club_head` (own club) | Remove a member |
| `/api/por` | GET | `student` | Download your POR certificate PDF |

Some features use **server actions** instead of API routes (files with `"use server"` at the top): `components/ibcc/actions.js`, `app/(protected)/dashboard/*/actions.js` and `app/api/club/*/…-actions.js`. They follow the same rule: each one checks the role first.

---

## 🗄️ Database Schema

> This section describes the main tables. The IBCC tables are listed at the end. If something here disagrees with the live database, the database wins. Please update this file when you change the schema.

The application uses **PostgreSQL** with **11 core tables** (plus the IBCC tables), **custom enums**, **foreign key constraints**, **triggers**, and **indexes**.

### ER Diagram

```mermaid
erDiagram
    users ||--o{ clubs : "heads"
    users ||--o{ events : "creates"
    users ||--o{ proposals : "creates"
    users ||--o{ bills : "creates"
    users ||--o{ inventory : "creates"
    users ||--o{ club_members : "added_by"
    users ||--o{ proposal_logs : "action_by"

    councils ||--o{ council_achievements : "has"

    clubs ||--o{ club_members : "has"
    clubs ||--o{ club_projects : "has"

    proposals ||--o{ proposal_logs : "tracks"

    users {
        uuid id PK
        text email UK
        text password
        text name
        app_role role
        timestamptz created_at
    }

    councils {
        uuid id PK
        varchar name UK
        text description
        varchar color
    }

    clubs {
        uuid club_id PK
        varchar club_name UK
        uuid club_head_id FK
    }

    events {
        uuid id PK
        varchar title
        varchar subtitle
        timestamptz event_date
        text description
        text_arr image_urls
        uuid created_by FK
    }

    proposals {
        uuid id PK
        varchar title
        text description
        text pdf_url
        varchar priority
        varchar current_stage
        int version
        uuid created_by FK
        uuid club_id
    }

    proposal_logs {
        uuid id PK
        uuid proposal_id FK
        uuid action_by FK
        varchar previous_stage
        varchar new_stage
        varchar action
        text remark
        timestamptz timestamp
    }

    inventory {
        uuid id PK
        uuid created_by FK
        text name
        text description
        text bill_url
        council_enum council
        text club_name
        text tenure
        inventory_type type
        inventory_status status
    }

    bills {
        uuid id PK
        text name
        text description
        text pdf_url
        text category
        uuid entity_id
        text entity_name
        uuid created_by FK
    }

    council_achievements {
        uuid id PK
        uuid council_id FK
        varchar title
        text description
        date achievement_date
        varchar image_url
    }

    club_members {
        uuid member_id PK
        uuid student_id FK
        uuid club_id FK
        varchar position
        varchar status
        uuid added_by FK
        uuid approved_by FK
        date tenure_start
        date tenure_end
    }

    club_projects {
        uuid project_id PK
        uuid club_id FK
        varchar title
        text description
        varchar status
        uuid created_by FK
    }
```

### Table Details

#### 👤 `users` — Authentication & Identity
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK, auto-generated |
| `email` | `text` | UNIQUE, NOT NULL |
| `password` | `text` | NOT NULL |
| `name` | `text` | — |
| `role` | `app_role` (enum) | NOT NULL, default: `club_head` |
| `created_at` | `timestamptz` | default: UTC now |

---

#### 🏛️ `councils` — Gymkhana Councils
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK |
| `name` | `varchar(255)` | UNIQUE, NOT NULL |
| `description` | `text` | — |
| `color` | `varchar(50)` | — |

---

#### 🏅 `clubs` — Student Clubs
| Column | Type | Constraints |
|---|---|---|
| `club_id` | `uuid` | PK |
| `club_name` | `varchar(100)` | UNIQUE, NOT NULL |
| `club_head_id` | `uuid` | FK → `users(id)`, ON DELETE CASCADE |

---

#### 👥 `club_members` — Club Membership with Approval Workflow
| Column | Type | Constraints |
|---|---|---|
| `member_id` | `uuid` | PK |
| `student_id` | `uuid` | FK → `users(id)`, UNIQUE with `club_id` |
| `club_id` | `uuid` | FK → `clubs(club_id)` |
| `position` | `varchar(100)` | — |
| `status` | `varchar(20)` | CHECK: `PENDING`, `TENURE_ADDED`, `APPROVED`, `REJECTED` |
| `added_by` | `uuid` | FK → `users(id)` |
| `approved_by` | `uuid` | FK → `users(id)` |
| `tenure_start` | `date` | — |
| `tenure_end` | `date` | — |

> **Trigger**: `trg_validate_club_member_roles` validates role constraints before insert/update.

---

#### 📂 `club_projects` — Club Project Tracking
| Column | Type | Constraints |
|---|---|---|
| `project_id` | `uuid` | PK |
| `club_id` | `uuid` | FK → `clubs(club_id)` |
| `title` | `varchar(150)` | NOT NULL |
| `description` | `text` | — |
| `status` | `varchar(20)` | CHECK: `IN_PROGRESS`, `COMPLETED` |
| `created_by` | `uuid` | FK → `users(id)` |

---

#### 🎪 `events` — Event Management
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK |
| `title` | `varchar(255)` | NOT NULL |
| `subtitle` | `varchar(255)` | — |
| `event_date` | `timestamptz` | NOT NULL |
| `description` | `text` | NOT NULL |
| `image_urls` | `text[]` | Array of image URLs |
| `created_by` | `uuid` | FK → `users(id)` |

---

#### 📝 `proposals` — Proposal Lifecycle
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK |
| `title` | `varchar(255)` | NOT NULL |
| `description` | `text` | — |
| `pdf_url` | `text` | NOT NULL |
| `priority` | `varchar(20)` | default: `NORMAL` |
| `current_stage` | `varchar(50)` | default: `OFFICE_REVIEW` |
| `version` | `int` | default: `1` |
| `created_by` | `uuid` | FK → `users(id)` |
| `club_id` | `uuid` | — |

> **Trigger**: `update_proposals_updated_at` auto-updates `updated_at` on every row modification.

---

#### 📋 `proposal_logs` — Proposal Audit Trail
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK |
| `proposal_id` | `uuid` | FK → `proposals(id)`, ON DELETE CASCADE |
| `action_by` | `uuid` | FK → `users(id)` |
| `previous_stage` | `varchar(50)` | — |
| `new_stage` | `varchar(50)` | — |
| `action` | `varchar(50)` | NOT NULL |
| `remark` | `text` | — |

---

#### 📦 `inventory` — Inventory Tracking
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK |
| `created_by` | `uuid` | FK → `users(id)` |
| `name` | `text` | NOT NULL |
| `description` | `text` | — |
| `bill_url` | `text` | — |
| `council` | `council_enum` | NOT NULL |
| `club_name` | `text` | — |
| `tenure` | `text` | NOT NULL |
| `type` | `inventory_type` | NOT NULL |
| `status` | `inventory_status` | default: `AVAILABLE` |

---

#### 💰 `bills` — Financial Bill Repository
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK |
| `name` | `text` | NOT NULL |
| `description` | `text` | — |
| `pdf_url` | `text` | NOT NULL |
| `category` | `text` | CHECK: `INVENTORY`, `EVENT` |
| `entity_id` | `uuid` | NOT NULL, indexed |
| `entity_name` | `text` | NOT NULL |
| `created_by` | `uuid` | FK → `users(id)` |

---

#### 🏆 `council_achievements` — Council Achievements
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | PK |
| `council_id` | `uuid` | FK → `councils(id)`, ON DELETE CASCADE |
| `title` | `varchar(255)` | NOT NULL |
| `description` | `text` | NOT NULL |
| `achievement_date` | `date` | NOT NULL |
| `image_url` | `varchar(500)` | — |

---

### Custom Enums

| Enum | Used In | Values |
|---|---|---|
| `app_role` | `users.role` | `student`, `club_head`, `gs_snt`, `gs_cult`, `contingent_leader`, `office`, `adosa`, `dosa` (must match `config/roles.js`) |
| `council_enum` | `inventory.council` | Council identifiers |
| `inventory_type` | `inventory.type` | Inventory item categories |
| `inventory_status` | `inventory.status` | `AVAILABLE`, etc. |

### Database Triggers

| Trigger | Table | Event | Description |
|---|---|---|---|
| `update_proposals_updated_at` | `proposals` | BEFORE UPDATE | Auto-updates `updated_at` timestamp |
| `trg_validate_club_member_roles` | `club_members` | BEFORE INSERT/UPDATE | Validates user roles for membership operations |

### Indexes

| Index | Table | Column | Purpose |
|---|---|---|---|
| `idx_bills_entity_id` | `bills` | `entity_id` | Fast lookup of bills by linked entity |

### IBCC tables

Used by the Inter-Batch Cultural Championship pages. Columns are the ones the code uses.

| Table | Key columns | Purpose |
|---|---|---|
| `ibcc_events` | `id`, `name`, `club_id`, `start_time`, `end_time`, `venue` | IBCC event schedule |
| `ibcc_contingents` | `id`, `name` | Competing contingents (batches) |
| `ibcc_contingent_leaders` | `contingent_id`, `user_id` (composite PK) | Which users lead which contingent |
| `ibcc_scores` | `event_id`, `contingent_id` (unique together), `score`, `judging_sheet_url`, `submitted_by` | Score per contingent per event |
| `ibcc_contentions` | `id`, `score_id`, `contingent_id`, `reason`, `status`, `resolution_notes` | Score disputes raised by contingent leaders |


---

## 🧰 Common tasks

### Add a new user
Login only works for emails already in `users`. Add them with SQL, e.g. in the Supabase SQL editor:

```sql
INSERT INTO users (id, name, email, role)
VALUES (gen_random_uuid(), 'Full Name', 'someone@iiti.ac.in', 'student');
```

To make someone a **club head**, set their role to `club_head` **and** set `clubs.club_head_id` to their user id.

### Change someone's role
```sql
UPDATE users SET role = 'office' WHERE email = 'someone@iiti.ac.in';
```
It takes effect within 5 minutes. The user doesn't need to log out.

### Add a new role or dashboard
1. Add the role to the database enum (`app_role`) if you use one.
2. Add it to `ROLES`, `DASHBOARD_ACCESS` and `ROLE_HOME` in **`config/roles.js`**.
3. Create `app/(protected)/dashboard/<folder>/layout.js` (copy an existing one, e.g. `dosa/layout.js`).
4. Add its menu items to `MENU_ITEMS` in `components/Sidebar.jsx`.
5. In every API route or server action the new role should use, add the role to its check.

### Add a new API route safely
- Start with `const session = await auth();` and return `401` unless `session.user.role` is allowed.
- If the data belongs to a club or contingent, check it belongs to the caller (see `app/api/club/remove-members/[memberId]/route.js`).
- Always use `$1, $2…` parameters in SQL. Never build SQL with string concatenation.
- Don't send `error.message` back to the browser. Log it with `console.error` and return a generic message.
- Validate uploads: use `readPdfUpload()` from `config/uploads.js` for PDFs.

### Keep dependencies safe
Run `npm audit` every now and then. Update `next` and `next-auth` when security fixes come out.

---

## 🩺 Troubleshooting

| Problem | Likely cause |
|---|---|
| Login says *Access Denied* | The email isn't in `users`, or it isn't a verified `@iiti.ac.in` Google account |
| Google error `redirect_uri_mismatch` | Add `<your-site>/api/auth/callback/google` to the OAuth client's redirect URIs |
| `Please define DATABASE_URL` on start | `.env` is missing or in the wrong folder (it must be in `gymkhana_website/`) |
| `npm run build` fails on `/ibcc/schedule` or similar | The build can't reach the database. Set a working `DATABASE_URL`. |
| A user keeps getting sent back to their own dashboard | That's expected when they open another role's page. Check their `users.role` matches `config/roles.js`. |
| *Unauthorized* on a GS action | The user's role must be exactly `gs_snt` |
| Uploads fail | Check `SUPABASE_SERVICE_ROLE_KEY` and that the buckets exist: `proposals`, `inventory`, `event-images`, `achievement_images` |

---

## 🤝 Contributing

1. Create a branch: `git checkout -b feature/your-feature`
2. Make your change and run it locally with `npm run dev`
3. Commit with a clear message: `git commit -m "Add X to club head dashboard"`
4. Push and open a Pull Request

Before opening a PR, check that:
- New pages are inside the right role folder (so they get its `layout.js` role check)
- New API routes check the role (see [Add a new API route safely](#add-a-new-api-route-safely))
- No secrets or `.env` files are committed

---

## 📄 License

Developed and maintained by the **Web Team, IIT Indore** for the Student's Gymkhana.

<div align="center">

**Built with ❤️ by the Web Team at IIT Indore**

</div>
