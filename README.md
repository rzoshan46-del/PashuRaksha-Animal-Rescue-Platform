# PashuRaksha — Animal Rescue & Welfare Platform

**Every Life Deserves a Second Chance.**

PashuRaksha is an animal welfare and rescue coordination platform connecting citizens, volunteers, NGOs, veterinary clinics and shelters. It aims to streamline animal rescue reporting, AI-assisted urgency assessment, rescue coordination, medical care tracking and responsible adoption.

Initially focused on Bengaluru, the platform is designed to expand across India.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling & UI:** Tailwind CSS, shadcn/ui primitives, lucide-react
- **Routing:** react-router-dom
- **Backend Platform:** Supabase (PostgreSQL, Auth, Storage)
- **Maps:** Leaflet, react-leaflet and OpenStreetMap
- **AI Assistance (Planned):** Gemini API through server-side integration

## Project Architecture

```text
src/
├── components/
│   ├── brand/
│   ├── common/
│   ├── map/
│   └── ui/
├── config/
├── hooks/
├── layouts/
├── pages/
├── services/
├── styles/
├── types/
└── utils/
```

The application is organized by responsibility to keep UI components, configuration, external services and domain logic separated as the project grows.

## Design Direction

- **Forest Green:** Primary brand identity and actions.
- **Warm Cream:** Comfortable, accessible surfaces.
- **Subtle Coral:** Urgency indicators and highlights.
- **Mobile-first:** Responsive layouts, accessible navigation and visible focus states.

## Local Setup

### Prerequisites

- Node.js >= 20
- npm >= 10

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and add your Supabase public project configuration when available.

```bash
cp .env.example .env.local
```

Never expose Supabase service-role keys or private API keys in frontend environment variables.

### 3. Start development server

```bash
npm run dev
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run typecheck` | Runs TypeScript checks |
| `npm run lint` | Runs ESLint |
| `npm run build` | Builds the production application |
| `npm run preview` | Previews the production build |

## Development Roadmap

- **Phase 0 — Foundation:** Project architecture, tooling, reusable UI components and initial pages.
- **Phase 1 — UI/UX:** Complete responsive platform interface and user journeys.
- **Phase 2 — Authentication & Database:** Supabase integration, user roles and Row-Level Security.
- **Phase 3 — Rescue Reporting:** Animal reports, photographs, location and rescue case tracking.
- **Phase 4 — RescueChain:** Volunteer matching, rescue assignments, timelines and notifications.
- **Phase 5 — PashuID:** Animal identity, QR codes and medical records.
- **Phase 6 — Adoption & Foster Care:** Verified listings, applications and welfare follow-ups.
- **Phase 7 — AI Assistance:** Human-reviewed urgency suggestions, duplicate detection and analytics.
- **Phase 8 — Security & Testing:** Authorization, privacy, reliability and quality assurance.
- **Phase 9 — Deployment:** Production configuration and deployment.

*Features are implemented progressively. Planned functionality should not be considered operational until verified.*

## Project Principles

- Animal welfare and responsible rescue come first.
- Human responders retain control over rescue decisions.
- Personal information and precise animal/report locations are protected.
- Verified organizations and accountable rescue records are prioritized.
- The initial development approach prioritizes free and open-source tools.

## Project Status

**Current stage:** Phase 0 — Project Foundation.

## License

License and contribution guidelines will be added as the project matures.