# Nexlevr Internship Application Tracker

Intermediate track, Quest 1 of the Nexlevr AI-Native Full Stack internship. It's a small app to collect and review internship applications.

**Live site:** https://nexlevr-tracker.vercel.app

## What it does

- A public form where people apply (name, email, domain, portfolio link, message)
- A Supabase (Postgres) database that stores every application
- A password-protected `/admin` page that lists applications grouped by domain

## Built with

- Next.js (App Router, Server Actions)
- Tailwind CSS
- Supabase (Postgres)
- Deployed on Vercel

## How it works

- The form posts to a server action, which validates the input and saves it with the Supabase secret key. The key stays on the server and never reaches the browser.
- Row Level Security is on for the `applications` table, so the public cannot read or write it directly.
- The admin page checks a password and sets an httpOnly cookie. It is simple shared-password protection, fine for a demo but not a full user system.

## Run it locally

1. Clone the repo and install:
   ```bash
   git clone https://github.com/ahlamnuru/nexlevr-tracker.git
   cd nexlevr-tracker
   npm install
   ```
2. Create a Supabase project and run `supabase/schema.sql` in its SQL Editor.
3. Copy `.env.example` to `.env.local` and fill in your values.
4. Start it:
   ```bash
   npm run dev
   ```
5. Open http://localhost:3000 and http://localhost:3000/admin

## What went wrong along the way

- A Vercel build failed on a broken layout file in an earlier project, so I now run `npm run build` before every push.
- Saving failed with a row-level security error, then "Invalid API key". The cause was the wrong Supabase key in my env file. Fixing it taught me the difference between the publishable and secret keys.

---

Made by Ahlam Nuru Abdu