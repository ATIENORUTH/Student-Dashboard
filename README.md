# Aether // Futuristic Student Dashboard

A state-of-the-art, high-fidelity responsive Student Dashboard prototype constructed using **Next.js 16 (App Router)**, **Supabase SSR**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## 🚀 Key Features

1. **Futuristic Bento Grid Layout**: A dark obsidian grid utilizing responsive layout rules.
   - *Desktop*: 3-column dense dashboard grid with a persistent collapsible sidebar.
   - *Tablet*: 2-column layout with auto-collapsing sidebar to maximize space.
   - *Mobile*: Single-column scrollable feed with a floating glassmorphic bottom navigation.
2. **Supabase SSR Sync**: Utilizes Next.js Server Components with `@supabase/ssr` to fetch course module information directly from a Supabase database.
3. **Pulsing Skeleton States**: Interactive loaders show custom skeleton states while asynchronous server actions are executing.
4. **Interactive Component Boundaries**: Employs React 19 / Next.js 16's `unstable_catchError` from `next/error` to implement localized component-level error boundaries, allowing users to retry data sync without crashing the page.
5. **Dynamic Physics Animations**: Powered by `framer-motion` for spring physics page-load staggers, glowing hover scales, and sidebar transition micro-interactions using shared `layoutId`.

---

## 🛠️ Tech Stack & Conventions

- **Framework**: Next.js 16.2.7 (App Router with canary React 19 capabilities)
- **Database**: Supabase + PostgreSQL
- **Styles**: Tailwind CSS v4 (CSS-only directive config inside `app/globals.css`)
- **Animations**: Framer Motion 12.4.0
- **Icons**: Lucide React 1.17.0

---

## 📦 Database Seeding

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
  ('Advanced Quantum Mechanics', 65, 'Zap'),
  ('Neural Network Architectures', 42, 'Cpu'),
  ('Spatio-Temporal Logic', 88, 'Blocks'),
  ('Bio-Mimetic Engineering', 12, 'Dna');
```

---

## ⚙️ Environment Configuration

1. Copy the environment template:
   ```bash
   cp .env.example .env.local
   ```
2. Fill in your project credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

---

## 💡 Architecture & Next.js 16 Challenges

### 1. Next.js 16 Async Headers & Cookies
In Next.js 16, accessing cookies inside Server Components is fully asynchronous. The `cookies()` utility returns a promise that must be awaited. The Supabase Server Client is adjusted accordingly:
```typescript
const cookieStore = await cookies();
const client = createServerClient(..., {
  cookies: {
    getAll() { return cookieStore.getAll() },
    setAll(cookiesToSet) { ... }
  }
});
```

### 2. Micro-interactions with Framer Motion `layoutId`
The sidebar selection indicator utilizes shared `layoutId` layout animations. When switching active tabs, the selection background border and gradient glow slide smoothly with spring physics, giving a premium software feel.

### 3. Graceful Recovery using `unstable_catchError`
If a network error or missing tables crash the data fetch, the dashboard intercepts this error via `unstable_catchError` boundary, displaying a customized recovery panel with a `Re-Initialize Core` button that invokes `unstable_retry()` under a React transition context to re-trigger server component queries.
