# PROJECT_BRIEF.md: BloodLink Nepal

## LEVEL 1: FINAL RESULT
A clean, calm, bilingual (English and Nepali) website for BloodLink Nepal, a project of the non-profit LifeLine Labs Nepal. It connects voluntary blood donors with families in an emergency, starting in Kathmandu Valley.

It will be shown to a professor and class from my laptop (localhost). It must look trustworthy, work on phones, and run without errors during the demo.

Success means a visitor can: understand the mission in 10 seconds, register as a donor, send an emergency blood request, see matching verified donors, and see the alert log. An admin can approve donors and see everything.

## LEVEL 2: HOW I WANT IT

### Tech
- Next.js (App Router), Tailwind CSS, Mongoose
- MongoDB Atlas. Connection string in .env.local only.
- next-intl with a visible EN / नेपाली toggle in the header
- Run with npm run dev. Keep it ready for Vercel later.
- Keep dependencies few. Ask me before adding any extra package.

### Features
1. Landing page: mission, how it works in 3 steps, buttons "Become a Donor" and "Request Blood", impact counter
2. Donor registration: name, blood type, area, phone, consent checkbox
3. Donor verification: new donors are "Pending". Admin approves them and they get a "Verified" badge.
4. Emergency request form: blood type needed, hospital, area, urgency, contact number
5. Blood type matching: show verified, compatible donors in the same area
6. Emergency alerts: simulated SMS or email to matched donors. Save each alert in the database and show it on screen. No real messages are sent.
7. Partners page: one hospital and one university donor group (placeholder names)
8. Admin dashboard: pending donors, requests, alerts, donor count toward the goal of 500

### Blood compatibility (use exactly this)
Recipient can receive from:
- O-: O-
- O+: O+, O-
- A-: A-, O-
- A+: A+, A-, O+, O-
- B-: B-, O-
- B+: B+, B-, O+, O-
- AB-: AB-, A-, B-, O-
- AB+: all types

### Data
- Fake sample data now. One seed file only (npm run seed). Real data will replace it later.
- Area options for now: Kathmandu, Lalitpur, Bhaktapur
- Never invent statistics or sources. Mark placeholders clearly.

### Admin
- Simple password login. Password in .env.local as ADMIN_PASSWORD. Use an httpOnly cookie.
- Protect all /admin routes.

### Privacy
- Never show donor phone numbers publicly. Show them only to the admin or after a match.
- Validate all forms with clear error messages in both languages.

### Language
- All text lives in messages/en.json and messages/ne.json. No hardcoded text in components.
- Write Nepali in simple everyday words. I will review it.

### Design
- Clean and calm. Soft, organic, warm. Match the logo (leaves, vessel, link).
- Background #FFF2DB. Main color and text #60241E.
- Derived tones allowed: lighter brown for hover (#7A3A32), darker cream for card borders (#F0DDB8).
- Optional urgency accent #B3261E, only for emergency buttons and urgent labels.
- Rounded cards, lots of white space, large readable text, simple icons, mobile first.
- Fonts: Inter for English, Noto Sans Devanagari for Nepali.
- Logo: bloodlink_logo.svg is in the project root. Move it to /public/brand/logo.svg and use it in the header and favicon. The logo has a cream background, so keep the header cream.

## LEVEL 3: WHAT IT LOOKS LIKE
- No reference site yet. Use the logo and the two brand colors as the visual base.
- Tone of text: short, warm, simple words. Hopeful, never scary.

## WORKING RULES FOR THE AGENT
1. Read this file and the Progress Log at the start of every session.
2. Do one build step at a time. After each step, show what changed, say how to run it, and stop for my approval.
3. Keep chat replies short. Do not paste code into chat. Edit only the files that need to change. No full rewrites, no extra docs, no unrequested tests.
4. After each approved step, update the Progress Log below.
5. If something is unclear, ask one short question. Do not guess.
6. Keep code simple and commented in plain English.

## BUILD ORDER (a checklist, not a schedule)
- [x] S1 Project setup, Tailwind, brand theme, next-intl (EN/NE), MongoDB connection, logo, landing page
- [x] S2 Database models and seed file
- [x] S3 Donor registration form and API
- [x] S4 Admin login, dashboard, donor verification
- [x] S5 Emergency request form and blood type matching
- [x] S6 Simulated alerts and alert log
- [x] S7 Partners page and impact counter
- [ ] S8 Nepali text review, mobile check, error handling, demo run-through

## PROGRESS LOG
- **S1 (Done):** Set up Next.js App Router, Tailwind CSS, brand theme (`#FFF2DB` / `#60241E` / `#7A3A32` / `#F0DDB8` / `#B3261E`), `Inter` + `Noto Sans Devanagari` fonts, `next-intl` EN/नेपाली cookie-based toggle, moved logo to `/public/brand/logo.svg` (header + favicon), added MongoDB Atlas connection helper (`src/lib/db.ts`) with `.env.example` / `.env.local`, and built the bilingual landing page. Verified `npm run typecheck`, `npm run build`, and EN/NE responses on local server.
- **S2 (Done):** Created Mongoose models (`src/models/Donor.ts`, `src/models/BloodRequest.ts`, `src/models/Alert.ts`) with `pending`/`verified` donor statuses, blood compatibility helper (`src/lib/blood-compatibility.ts`), and fake sample seed file (`scripts/seed.mts`) with 25 donors across Kathmandu/Lalitpur/Bhaktapur, 4 requests, and simulated alerts wired to `npm run seed`. Verified `npm run typecheck`, `npm run build`, compatibility rules output, and seed script execution (stops cleanly with missing `MONGODB_URI` message until Atlas URI is added to `.env.local`).
- **S3 (Done):** Added donor validation & phone normalization (`src/lib/donor-validation.ts`), `POST /api/donors` endpoint (`src/app/api/donors/route.ts`) saving donors with `status: "pending"`, blocking duplicate phone numbers (409), and never returning phone numbers publicly. Built `/donate` (`src/app/donate/page.tsx` + `src/components/DonorRegistrationForm.tsx`) with EN/NE error messages and pending verification thank-you screen, and linked header and landing page "Become a Donor" buttons to `/donate`. Verified `npm run typecheck`, `npm run build`, `/donate` rendering in EN/NE, and `/api/donors` 400 validation JSON in EN/NE.
- **S4 (Done):** Built the `/admin` dashboard server component (`src/app/admin/page.tsx`) protected by `isAdminAuthenticated` session check, count cards (pending donors, verified donors, total requests, total alerts), goal progress bar toward 500 verified donors, pending donors table with inline Verify & Reject confirmation actions calling `/api/admin/donors/[id]`, verified donors table with verified badges, and logout button calling `/api/admin/logout`. Verified typecheck and production build successfully.
- **S5 (Done):** Built the bilingual `/request` page and `BloodRequestForm` component with validation (`src/lib/request-validation.ts`), urgency levels, and hospital area selection. Created `POST /api/requests` to save requests and return matched verified compatible donors using `BLOOD_COMPATIBILITY` rules, ensuring donor privacy by only returning first names. Added bilingual strings to `en.json` and `ne.json` for requests and urgencies, and linked "Request Blood" buttons in the header and landing page to `/request`. Verified `npm run typecheck` successfully.
- **S6 (Done):** Implemented simulated alerts in `POST /api/requests` creating up to 20 alerts per request (with uniqueness checks per donor and request) containing bilingual (English & Nepali) details of blood type needed, hospital, area, and urgency. Updated `/request` result screen to show "X alerts sent (simulated for demo)" without exposing donor names or private details. Added English-only "Alert Log" table to the bottom of the `/admin` dashboard (`src/app/admin/page.tsx` and `src/components/AdminDashboardClient.tsx`) showing the last 20 alerts (newest first): time, donor first name, blood type, hospital, urgency, and status "Simulated". Verified successful typecheck and production build.
- **S7 (Done):** Created bilingual public `/partners` page (`src/app/partners/page.tsx`) with placeholder partner cards for a hospital and a university donor group. Added "Partners" link to the header (`src/components/Header.tsx`). Built the `ImpactCounter` server component (`src/components/ImpactCounter.tsx`) reading verified donor count from the database out of 500 with a progress bar, handling unreachable database gracefully by hiding the card without throwing errors, and displaying only the aggregate count without donor details. Rendered `ImpactCounter` on both the landing page (`src/app/page.tsx`) and `/partners`. Added EN/NE translations in `messages/en.json` and `messages/ne.json`. Verified successful typecheck and production build.
