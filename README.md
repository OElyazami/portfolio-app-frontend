# Portfolio Manager

A management dashboard for portfolio content — projects, skills, certifications, companies, clients, categories, and profile information. Built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. This app is exclusively for **content management**; the public-facing portfolio website is a separate application.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?logo=tailwind-css)

---

## Features

### Dashboard
- **Overview** — Stats cards showing counts for all managed entities, with quick actions
- **Projects CRUD** — Create, edit, delete projects with rich form fields (categories, skills, client, company, featured flag)
- **Skills CRUD** — Manage skills with icons, years of experience, and featured flags
- **Certifications CRUD** — Add and edit professional certifications
- **Companies CRUD** — Manage work experience / company entries
- **Clients CRUD** — Manage client list
- **Categories CRUD** — Create and manage project categories with colors and icons
- **Profile Editor** — Complete profile management (bio, job title, avatar, contact info, social links)

### Auth
- JWT-based authentication (login / register)
- Protected routes — unauthenticated users are redirected to login

### UX / DX
- Dark mode with system preference detection
- Skeleton loading states for all data
- Responsive design (mobile-first, sidebar on desktop, horizontal nav on mobile)
- Reusable component library (Button, Card, Badge, Modal, Input, EmptyState, Skeleton)
- Centralized API client with JWT management
- Environment-based configuration

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 14](https://nextjs.org/) | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [Lucide React](https://lucide.dev/) | Icons |
| [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Class name utilities |

---

## Prerequisites

- **Node.js** >= 18.x
- **npm**, **yarn**, or **pnpm**
- **Portfolio API** backend running (default: `http://localhost:8000`)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | Backend API base URL (no trailing slash) | `http://localhost:8000` |

### 3. Start the development server

```bash
npm run dev
```

The app will be available at **http://localhost:3000**. You will be redirected to the login page.

### 4. Build for production

```bash
npm run build
npm start
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                # Root layout (metadata)
│   ├── client-layout.tsx         # Client layout (auth provider, navbar)
│   ├── page.tsx                  # Root redirect → /dashboard or /login
│   ├── globals.css               # Global styles
│   ├── login/page.tsx            # Login page
│   ├── register/page.tsx         # Register page
│   └── dashboard/                # Management dashboard (auth-protected)
│       ├── layout.tsx            # Sidebar layout
│       ├── page.tsx              # Overview with stats & quick actions
│       ├── projects/page.tsx     # Manage projects
│       ├── skills/page.tsx       # Manage skills
│       ├── certifications/page.tsx
│       ├── companies/page.tsx
│       ├── clients/page.tsx
│       ├── categories/page.tsx
│       └── profile/page.tsx      # Edit profile
├── components/
│   ├── dashboard/
│   │   └── CrudPage.tsx          # Reusable CRUD page component
│   ├── layout/
│   │   └── Navbar.tsx            # Top navigation bar
│   ├── providers/
│   │   └── AuthProvider.tsx      # Auth context & JWT management
│   └── ui/
│       ├── Badge.tsx
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── EmptyState.tsx
│       ├── Input.tsx
│       ├── Modal.tsx
│       └── Skeleton.tsx
├── hooks/
│   └── useApi.ts                 # Data fetching & mutation hooks
└── lib/
    ├── api.ts                    # API client (centralized, JWT-aware)
    ├── types.ts                  # TypeScript interfaces
    └── utils.ts                  # Utility functions (cn, formatDate, etc.)
```

---

## API Endpoints Consumed

All endpoints are resolved from `NEXT_PUBLIC_API_BASE_URL`:

| Area | Endpoints |
|---|---|
| **Auth** | `POST /api/auth/login`, `POST /api/auth/register`, `GET /api/auth/me` |
| **Profile** | `GET /v1/api/profile/me`, `POST /v1/api/profile/create`, `PUT /v1/api/profile/update` |
| **Projects** | `GET /v1/api/project/list`, `/my-projects`, `GET /:id`, `POST /create`, `PUT /:id`, `DELETE /:id`, `PATCH /:id/toggle-featured` |
| **Skills** | `GET /v1/api/skill/list`, `GET /:id`, `POST /create`, `PUT /:id`, `DELETE /:id` |
| **Categories** | `GET /v1/api/category/list`, `GET /:id`, `POST /create`, `PUT /:id`, `DELETE /:id` |
| **Certifications** | `GET /v1/api/certification/list`, `GET /:id`, `POST /create`, `PUT /:id`, `DELETE /:id` |
| **Companies** | `GET /v1/api/company/list`, `GET /:id`, `POST /create`, `PUT /:id`, `DELETE /:id` |
| **Clients** | `GET /v1/api/client/list`, `GET /:id`, `POST /create`, `PUT /:id`, `DELETE /:id` |

---

## Customization

### Theming

Colors are defined in `tailwind.config.ts` under `theme.extend.colors`:

- **`brand`** — Primary accent color (default: Indigo)
- **`surface`** — Neutral grays for backgrounds and text

### Dark Mode

Toggled via the navbar sun/moon button and persisted in `localStorage`. Uses Tailwind's `class` strategy.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Create optimized production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

---

## License

MIT
