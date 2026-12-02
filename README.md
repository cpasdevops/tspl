# TSPL — Corporate Manufacturing Website & Firebase CMS

Responsive corporate website, partner portal, and full-featured Firebase CMS built with **React 19, TypeScript, Tailwind CSS v4, React Router, Firebase (Auth, Firestore, Storage), Recharts, and Google Maps Platform**.

## Features
- **Public Corporate Website**: Top bar + sticky navbar with Corporate & nested Product category dropdowns, homepage hero slider, company overview, Infrastructure & Quality cards, industries served, featured products, animated counters, client logo carousel, latest news, and industrial footer.
- **Dynamic Inner Pages**: Firestore-backed Corporate & Operations pages, Milestones timeline, Leadership Team, Products catalog & detail page (gallery, specs table, brochure PDF, Enquire Now modal), Network directory, Newsroom, Awards, Careers with resume upload, Contact page with interactive Google Map, and Downloads library with login-gated files.
- **Authentication & RBAC**: Firebase Auth (Google Sign-In, Email/Password, Forgot Password) with `admin`, `editor`, and `user` roles. Logged-in customers can download protected files and track their enquiries in `/account`.
- **Admin Panel (`/admin`)**: Sidebar CMS dashboard with monthly enquiries chart, CSV export, rich-text editor, Firebase Storage uploads, search, delete confirmation dialogs, user role management, and global site settings.

## Setup & Configuration

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Copy `.env.example` to `.env` if running outside AI Studio (in AI Studio, `firebase-applet-config.json` and `VITE_GOOGLE_MAPS_API_KEY` are auto-provisioned):
   - `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`, `VITE_FIREBASE_DATABASE_ID`
   - `VITE_GOOGLE_MAPS_API_KEY`
   - `VITE_ADMIN_EMAIL` (bootstrapped first admin email)

3. **Firebase Console Providers**:
   - **Google Sign-In** works immediately out of the box.
   - To enable **Email/Password** login and password reset, open **Firebase Console → Authentication → Sign-in method** and toggle **Email/Password** on.
   - Deploy `firestore.rules` and `storage.rules` (`firebase deploy --only firestore:rules,storage`).

4. **First Admin & Seeding Demo Data**:
   - Sign in at `/login` using the configured admin email (`vidyasharma121@gmail.com` via Google Sign-In).
   - Open `/admin` and click **Seed Demo Content to Firestore** on the dashboard to populate all CMS collections into Firestore.

5. **Run Development Server / Production Build**:
   ```bash
   npm run dev
   npm run build
   ```
