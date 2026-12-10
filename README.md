# PashuRaksha

**PashuRaksha** is a production-oriented animal rescue, welfare coordination, and verified adoption platform. It is designed to connect citizens reporting injured or distressed animals with field rescuers, veterinary clinics, and verified shelters using accessible, mobile-first web technology.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling & UI:** Tailwind CSS, `shadcn/ui` primitives, `lucide-react`
- **Routing:** `react-router-dom`
- **Backend Platform (Phase 1+):** Supabase (PostgreSQL, Auth, Storage)
- **Maps:** Leaflet + `react-leaflet` + OpenStreetMap tiles (zero-cost, open map data)
- **AI Assistance (Later Phase):** Gemini API (server-side via Supabase Edge Functions)

---

## Project Architecture

The frontend is organized by responsibility so new phases can grow cleanly without coupling UI components to backend or configuration details:

```text
src/
├── components/
│   ├── brand/          # Brand identity components (BrandLogo)
│   ├── common/         # Shared domain-agnostic UI helpers (StatusPill)
│   ├── map/            # Reusable Leaflet + OpenStreetMap wrapper (LeafletMapShell)
│   └── ui/             # shadcn/ui-aligned primitives (Button, Card, Badge, Separator)
├── config/             # Environment parsing, route constants, and map defaults
├── hooks/              # Reusable React hooks (useMediaQuery, useDocumentTitle)
├── layouts/            # Responsive application shells (MainLayout)
├── pages/              # Route-level views (HomePage, MapFoundationPage, NotFoundPage)
├── services/           # External service clients (typed Supabase singleton)
├── styles/             # Global styles, Tailwind directives, CSS theme tokens
├── types/              # Shared TypeScript interfaces and domain contracts
└── utils/              # Pure utility functions (cn, coordinate formatting)
```

---

## Design Direction

PashuRaksha pairs high-trust clinical clarity with compassionate warmth:

- **Forest Green (`#1B4332` / `#2D6A4F`)**: Primary brand actions, navigation focus, verified status indicators.
- **Warm Cream (`#FAF7F2` / `#F3ECE0`)**: Accessible, low-glare surfaces and card framing.
- **Subtle Coral (`#E06D53`)**: Urgent triage highlights and warm emotional accents.
- **Accessibility & Mobile-First:** Semantic landmarks, skip-to-content navigation, visible focus rings, and responsive breakpoints from mobile viewports upward.

---

## Local Setup

### 1. Prerequisites

- **Node.js** `>= 20` (tested on Node `v24.21.0`)
- **npm** `>= 10`

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local` and supply your Supabase project credentials when ready:

```bash
cp .env.example .env.local
```

> **Security note:** Never place secret service-role keys or Gemini API keys in `VITE_*` client environment variables. Client bundles only receive public `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

### 4. Run Locally

```bash
npm run dev
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with HMR. |
| `npm run typecheck` | Runs strict TypeScript type checking (`tsc --noEmit`). |
| `npm run lint` | Runs ESLint across all TypeScript and TSX files. |
| `npm run build` | Typechecks project references (`tsc -b`) and builds production assets (`vite build`). |
| `npm run preview` | Serves the production `dist/` bundle locally for inspection. |

---

## Development Roadmap

- **Phase 0 — Project Foundation (Current):**
  Workspace architecture, TypeScript/Vite/Tailwind/shadcn setup, ESLint & build scripts, Supabase client boundary, Leaflet + OpenStreetMap shell, `.env.example`, `.gitignore`, and documentation.
- **Phase 1 — Database Schema & Authentication:**
  Supabase PostgreSQL schema with Row-Level Security (RLS), role-based profiles (Citizen, Rescuer, Shelter/Vet), and Supabase Auth flows.
- **Phase 2 — Rescue Intake & Live Dispatch Map:**
  Geotagged rescue incident reporting with Supabase Storage photo uploads and interactive Leaflet map markers/filters.
- **Phase 3 — Shelter Welfare & Adoption Directory:**
  Verified shelter dashboards, medical/vaccination/sterilization records, and adoption inquiry workflows.
- **Phase 4 — AI-Assisted Triage (Gemini API):**
  Server-side Gemini integration via Supabase Edge Functions for incident summarization, urgency hints, and safe first-aid guidance.
