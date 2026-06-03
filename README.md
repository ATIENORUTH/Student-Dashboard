# Aether // Futuristic Student Dashboard

A high-fidelity, responsive Student Dashboard prototype constructed using **Next.js 16 (App Router)**, **Supabase SSR**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**. Optimized with an organic cybernetic **Forest Green, Sage, Lime, and Amber** theme.

---

## 🔗 Live Telemetry Links

* **Live Demo**: [student-dashboard-beryl-gamma.vercel.app](https://student-dashboard-beryl-gamma.vercel.app/)
* **Source Code Repository**: [github.com/ATIENORUTH/Student-Dashboard.git](https://github.com/ATIENORUTH/Student-Dashboard.git)

---

## 🚀 Getting Started

Follow these instructions to clone the repository, set up your local environment, and run the development server.

### 1. Clone the Repository
```bash
git clone https://github.com/ATIENORUTH/Student-Dashboard.git
cd Student-Dashboard
```

### 2. Install Dependencies
Ensure you have Node.js installed (v18.x or later is recommended). Run:
```bash
npm install
```

### 3. Database Seeding
To seed your Supabase database with student courses, execute the following SQL statement in your Supabase SQL Editor:
```sql
-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  progress INTEGER DEFAULT 0,
  icon_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Seed with initial data
INSERT INTO courses (title, progress, icon_name)
VALUES 
  ('Web Development', 80, 'Code2'),
  ('UI Design', 65, 'Palette'),
  ('Database Systems', 92, 'Database'),
  ('Machine Learning', 45, 'Brain');
```

### 4. Environment Configuration
Create a `.env.local` file in the root of the project:
```bash
cp .env.example .env.local
```
Add your Supabase endpoint and public key parameters inside `.env.local` (see the [Environment Variables](#%EF%B8%8F-environment-variables) section below).

### 5. Run the Local Server
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the active telemetry dashboard.

---

## ⚙️ Environment Variables

The project requires the following environment variables. Set them up in a `.env.local` file for local development:

```env
# The direct URL of your Supabase Project (HTTP protocol is required)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url

# Your public API service role key for authentication
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

## 🛠️ Tech Stack & Conventions

* **Framework**: Next.js 16.2.7 (App Router with canary React 19 capabilities)
* **Database Client**: `@supabase/ssr` (Server-side rendering auth state manager)
* **Styling**: Tailwind CSS v4 (inline theme variable overrides in `app/globals.css`)
* **Animations**: Framer Motion 12.4.0 (for physics-based transitions)
* **Iconography**: Lucide React 1.17.0

---

## 💡 Architecture & Next.js 16 Challenges

### 1. Asynchronous headers and cookies
In Next.js 16, accessing cookies inside Server Components is fully asynchronous. The `cookies()` utility returns a promise that must be awaited before requesting headers. The server client is adjusted accordingly:
```typescript
const cookieStore = await cookies();
const client = createServerClient(..., {
  cookies: {
    getAll() { return cookieStore.getAll() },
    setAll(cookiesToSet) { ... }
  }
});
```

### 2. Staggered Framer Motion Physics
The course modules load asynchronously and fade/translate in sequence using variants. Hovering over cards scales them by 2% and casts an organic colored drop-shadow corresponding to the card type (Lime, Emerald, Amber, or Forest Green).

### 3. Unstable Error Recovery Boundaries
If a network error or missing tables crash the data query, the dashboard intercepts the failure via `unstable_catchError` boundary, displaying a customized recovery panel with a `Re-Initialize Core` button that invokes `unstable_retry()` under a React transition context to re-trigger server component queries.
