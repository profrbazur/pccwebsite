# Polangui Community College — Official Website

The public website for **Polangui Community College (PCC)**, Alnay,
Polangui, Albay, Philippines — and the foundation for its future
Microsoft 365 / Microsoft Entra ID SSO-enabled School Management Portal.

## Current Development Phase

**Phase 1 — Official PCC Public Website.** See
[docs/PROJECT_DECISIONS.md](docs/PROJECT_DECISIONS.md) for the full,
permanent record of this and every other major project decision.

Current focus:

- Complete, accurate public website content
- Institutional presentation and branding quality
- Static/public page completeness (About, Academics, Admissions, Student
  Services, Research & Extension, News/Events, Contact)
- Responsive UI across desktop/tablet/mobile
- Accessibility and general website QA

Deferred to **Phase 2 — Microsoft 365 / Entra ID SSO** (begins only on
explicit instruction — not automatically):

- Registering an Entra ID application / requesting real Client ID, Tenant
  ID, or Client Secret
- Activating live Microsoft sign-in
- Building out `/portal` beyond its current minimal shell

The SSO architecture (`/login`, the Microsoft sign-in button,
`/auth/callback`, `ProtectedRoute`) is already scaffolded and stays in
place — it just isn't connected to a real tenant yet. Two domains matter
once Phase 2 starts, and must never be confused:

```text
Development / SSO testing domain:
polanguisandbox.online

Production domain:
polanguicommunitycollege.edu.ph
```

## About PCC

Polangui Community College is a local government-funded higher education
institution and the first Local Community College in Southeastern
Philippines, established in 1968. See
[docs/PCC_INSTITUTIONAL_CONTENT.md](docs/PCC_INSTITUTIONAL_CONTENT.md) for
the full consolidated institutional profile.

## Tech Stack

- **React 18** + **TypeScript** + **Vite 5**
- **React Router 6** for routing (including the `/portal` route guard)
- **Tailwind CSS** for styling, with a PCC green/gold/white design system
- **@azure/msal-browser** + **@azure/msal-react** for Microsoft 365 /
  Entra ID SSO (lazy-loaded — see
  [docs/AUTHENTICATION_ARCHITECTURE.md](docs/AUTHENTICATION_ARCHITECTURE.md))
- No backend yet — all content lives in `src/content/*.ts`, ready to be
  swapped for a CMS/API later

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in Microsoft SSO vars once available
npm run dev                  # http://localhost:5173
```

## Available Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check (`tsc -b`) then production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | ESLint over the whole project |
| `npm run typecheck` | TypeScript project-reference type check only |

## Project Structure

```text
src/
  App.tsx                route table (route-split with React.lazy)
  main.tsx                entry point — BrowserRouter + AuthProvider
  auth/                   Microsoft SSO architecture (see docs/AUTHENTICATION_ARCHITECTURE.md)
  content/                institutional content, separated from presentation
  components/
    layout/               Header, Navigation, Footer, PublicLayout, Breadcrumbs
    ui/                   PageHero, SectionHeading, cards, Timeline, states, Seo
    forms/                ContactForm
    auth/                 LoginForm, MicrosoftSignInButton, ProtectedRoute
  pages/                  one component per route, grouped by section
  assets/images/          seal, campus photo, org chart — extracted from the source DOCX
```

### Why content is separated from pages

Every page reads from `src/content/*.ts` rather than hardcoding copy, so
that institutional content can migrate to a CMS/database/API/SharePoint
later without rewriting page components. See
[docs/CONTENT_SOURCE_AUDIT.md](docs/CONTENT_SOURCE_AUDIT.md) for what's
verified vs. placeholder in that content today.

## Routes

**Public:**

```text
/  /about  /about/history  /about/vision-mission  /about/governance
/about/leadership  /about/identity  /academics  /academics/:slug
/admissions  /student-services  /research-extension  /news  /events
/contact  /privacy  /login
```

**Protected (behind `ProtectedRoute`, currently requires Microsoft sign-in):**

```text
/portal/dashboard
/portal/profile
```

## Environment Configuration

See `.env.example`. `VITE_SITE_URL` controls canonical/OG URLs and the
sitemap's domain. The `VITE_MICROSOFT_*` variables are intentionally left
unset during Phase 1 — the site runs fully without them, and the "Sign in
with Microsoft" button stays visibly disabled with the message *"Microsoft
365 Single Sign-On will be available when PCC's Microsoft 365 environment
is activated."* Do not populate these during Phase 1 (see
[docs/PROJECT_DECISIONS.md](docs/PROJECT_DECISIONS.md)). Never fill in
`MICROSOFT_CLIENT_SECRET` (server-side only, see `.env.example`) or expose
it with a `VITE_` prefix.

## Microsoft 365 / Entra ID Integration

Full architecture, token flow, and durable-identity design (tenantId +
Entra Object ID, not email) documented in
[docs/AUTHENTICATION_ARCHITECTURE.md](docs/AUTHENTICATION_ARCHITECTURE.md).

## Future Portal

`/portal` today is a minimal shell with a dashboard and profile page,
deliberately not expanded further during Phase 1. What it will eventually
become (Student/Faculty/Registrar/Executive/IT modules, arriving only after
Phase 2's identity foundation is in place) is documented in
[docs/FUTURE_PORTAL_ROADMAP.md](docs/FUTURE_PORTAL_ROADMAP.md).

## Known Placeholders

Content that PCC still needs to supply before launch (admissions
requirements/dates, approved privacy notice, full contact directory,
current photography, Entra tenant credentials) is tracked in
[docs/CONTENT_SOURCE_AUDIT.md](docs/CONTENT_SOURCE_AUDIT.md) and flagged
inline in the UI wherever it appears (look for the "Placeholder" or "Demo
content" badges).

## Deployment

Production domain is assumed to be `polanguicommunitycollege.edu.ph`,
configurable via `VITE_SITE_URL`. `npm run build` outputs a static
`dist/` directory — deployable to any static host or CDN. This is a
client-rendered SPA; the host must rewrite all non-file paths to
`index.html` for client-side routing to work (e.g. a `_redirects` /
`vercel.json` rewrite rule, or equivalent for the chosen host).
