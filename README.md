# PawRescue

A web application for reporting injured dogs so volunteers can locate and rescue them. Built with Next.js 16, Prisma, and NextAuth.

## Features

**Public**
- Report injured dogs with photos, map location, urgency level, and description
- Interactive map (Leaflet) for pinning exact location
- Photo upload (up to 3 images)

**Admin Panel** (`/admin`)
- Credential-based login
- Dashboard with report stats (total, pending, in progress, resolved)
- View report details with photos, map, and contact info
- Update report status and assign volunteers
- Delete reports (with photo cleanup)

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Database:** SQLite via Prisma ORM
- **Auth:** NextAuth v5 with credentials provider
- **Styling:** Tailwind CSS v4
- **Maps:** Leaflet / React-Leaflet

## Getting Started

### Prerequisites

- Node.js 18+

### Setup

```bash
# Install dependencies
npm install

# Generate Prisma client and run migrations
npx prisma generate
npx prisma migrate dev

# Seed the admin user
npm run seed

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment

Create a `.env` file:

```
DATABASE_URL="file:./dev.db"
AUTH_SECRET="your-secret-here"
```

### Default Admin Credentials

- **Email:** `admin@pawrescue.org`
- **Password:** `admin123`

## Project Structure

```
app/
  page.tsx                  # Homepage
  report/                   # Report submission form
  admin/
    login/                  # Admin login
    page.tsx                # Admin dashboard
    reports/[id]/           # Report detail + actions
  api/
    auth/                   # NextAuth route handler
    reports/                # Reports CRUD API
    upload/                 # Photo upload API
components/                 # Shared UI components
lib/
  auth.ts                   # NextAuth config
  prisma.ts                 # Prisma client
prisma/
  schema.prisma             # Database schema
  seed.ts                   # Admin user seeder
```
