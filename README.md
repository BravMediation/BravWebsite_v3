# Brāv — Online Conflict Management Platform

Brāv trains anyone in conflict management strategy. Certified **Brāv Ones** then resolve the conflicts of others — face to face, online.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Database | PostgreSQL (Neon) |
| ORM | Prisma 7 |
| Auth | Auth.js v5 (next-auth beta) + Credentials provider |
| Storage | AWS S3 |
| Cache | Redis (ioredis) |
| Email | Resend |
| Payments | Stripe |
| Font | Raleway (Google Fonts) |

---

## Project Structure

```
BravWebsite/
├── app/
│   ├── (public)/          # Public-facing pages (layout with Navbar + Footer)
│   │   ├── page.tsx        # Home
│   │   ├── about/
│   │   ├── blog/           # Articles list + [slug] detail
│   │   ├── brav-ones/
│   │   ├── contact/
│   │   ├── discussion/     # Coming soon
│   │   ├── faq/
│   │   ├── session/
│   │   └── store/          # Coming soon
│   ├── (auth)/             # Auth pages (centered card layout)
│   │   ├── login/
│   │   └── signup/
│   ├── globals.css         # Design tokens + Tailwind imports
│   └── layout.tsx          # Root layout (Raleway font, SessionProvider)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── ui/
│       └── YouTubePlayer.tsx
├── lib/
│   ├── actions/
│   │   └── signup.ts       # Server action (Zod validation + bcrypt)
│   ├── auth.ts             # Auth.js config
│   ├── prisma.ts           # Prisma client singleton
│   ├── redis.ts            # Redis client
│   └── s3.ts               # S3 client + presigned URLs
└── prisma/
    ├── schema.prisma
    ├── seed.ts
    └── migrations/
        └── 0_init/
            └── migration.sql
```

---

## Design System

All colors are defined as CSS custom properties in `app/globals.css` and exposed as Tailwind utilities via `@theme inline`. To change the site palette, edit only `globals.css`.

| Token | Tailwind Class | Usage |
|-------|---------------|-------|
| `--brav-navy` | `bg-brav-navy` | Nav, footer, hero backgrounds |
| `--brav-navy-deep` | `bg-brav-navy-deep` | Quote sections, deep dark bg |
| `--brav-teal` | `bg-brav-teal` / `text-brav-teal` | CTAs, links, highlights |
| `--brav-teal-dark` | `bg-brav-teal-dark` | Hover states |
| `--brav-sand` | `bg-brav-sand` | Page background |
| `--brav-sand-light` | `bg-brav-sand-light` | Alternate section bg |
| `--brav-sand-mid` | `border-brav-sand-mid` | Borders, dividers |
| `--brav-text` | `text-brav-text` | Body text |
| `--brav-muted` | `text-brav-muted` | Secondary / muted text |

---

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database (Neon project `brav_website_dev`)

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env` file in the root:

```env
# Database
DATABASE_URL="postgresql://..."

# Auth.js
AUTH_SECRET="your-secret"           # openssl rand -base64 32
NEXTAUTH_URL="http://localhost:3000"

# Resend (email)
RESEND_API_KEY="..."
```

### 3. Run database migrations

```bash
npx prisma migrate deploy
```

### 4. Seed the database (optional - to load test data into DB)

```bash
npx prisma db seed
```

### 5. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Database Models

| Model | Description |
|-------|-------------|
| `User` | Platform users — credentials or OAuth, with optional firstName/lastName |
| `Account` | OAuth provider accounts (Auth.js) |
| `Session` | Auth.js sessions |
| `VerificationToken` | Email verification tokens |
| `Article` | Blog/editorial content with category, status, and single author FK |
| `Post` | Community discussion posts (message, media, or poll) |
| `PollOption` | Options belonging to a poll post |
| `Vote` | User votes on poll options (unique per user+option) |

---

## Authentication

- **Strategy:** JWT (no database sessions)
- **Provider:** Credentials (email + password)
- **Password hashing:** bcryptjs, 12 rounds
- **Signup flow:** `/signup` → server action validates with Zod → hashes password → creates user → redirects to `/login?registered=1`

---

## Deployment (Vercel)

1. Push repo to GitHub
2. Import project in Vercel — set **Root Directory** to `BravWebsite`
3. Add all environment variables under **Settings → Environment Variables**
4. Run migrations against production DB:

```bash
DATABASE_URL="your-production-url" npx prisma migrate deploy
```

---

## Pages Status

| Page | Status |
|------|--------|
| Home | Live |
| About | Live |
| Blog (Articles) | Live |
| FAQ | Live |
| Brāv Ones | Live |
| Session | Live |
| Contact | Live |
| Login / Signup | Live |
| Discussion | Coming Soon |
| Store | Coming Soon |
| Password Reset | Pending |
| User Dashboard | Pending |
