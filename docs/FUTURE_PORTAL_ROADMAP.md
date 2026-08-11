# Future School Management Portal Roadmap

## Principle

**Website today. School digital platform tomorrow.**

```text
Official PCC Website
        ↓
Portal
        ↓
Microsoft 365 Identity
        ↓
PCC Portal
        ↓
Future School Management Modules
```

The public website was built so this progression is natural — content is
separated from presentation (`src/content/`), the Microsoft SSO
architecture is real (not decorative), and `/portal` routes are reserved —
without overbuilding the management system itself. This document describes
the phase sequence and what comes after the current phase.

For the authoritative, permanent record of which phase is active and why,
see [PROJECT_DECISIONS.md](PROJECT_DECISIONS.md). This roadmap gives the
detail; that file is the one-page source of truth.

## Phase 1 — Official PCC Public Website *(current)*

Complete and obtain stakeholder satisfaction/approval before anything
below begins. Scope: institutional content accuracy, layout, branding,
responsiveness, accessibility, and general usability of the public site.
`/login` and `/portal` exist as scaffolding — visible, real architecture —
but are not connected to a live identity provider.

## Phase 2 — Microsoft 365 / Entra ID SSO

**Begins only on explicit instruction — not automatically on Phase 1
completion.**

Development and testing use the sandbox domain
[`polanguisandbox.online`](PROJECT_DECISIONS.md#microsoft-365-development--sandbox-domain)
— never PCC's real tenant, never real student/staff data. Objectives:

- Entra App Registration (sandbox tenant first)
- MSAL configuration against real `VITE_MICROSOFT_CLIENT_ID` /
  `VITE_MICROSOFT_TENANT_ID` values
- Real SSO end-to-end: `/login` → Microsoft → `/auth/callback` → `/portal/dashboard`
- Authenticated identity retrieval (Tenant ID + Entra Object ID — see
  `src/auth/identity.ts` and
  [AUTHENTICATION_ARCHITECTURE.md](AUTHENTICATION_ARCHITECTURE.md))
- Protected PCC Portal routes with real session validation

Production migration happens later, against
[`polanguicommunitycollege.edu.ph`](PROJECT_DECISIONS.md#microsoft-365-production-domain),
only once the sandbox flow is proven and PCC's real Microsoft 365
environment is ready.

## Phase 3 — PCC Identity / Role Integration

Once real Entra sign-in works, map authenticated identities to PCC roles:
Student, Faculty, Non-Teaching Personnel, Program Chair, Department Head,
College Leadership, IT Personnel. This is the prerequisite for every module
in Phase 4, since all of them need to know not just *who* signed in but
*what role* they hold.

## Phase 4+ — School Management Modules

Only after the identity + role foundation from Phases 2–3 is stable:

### Student Portal
Profile, enrollment, enrolled subjects, class schedule, grades, curriculum
evaluation, academic history, announcements, document requests.

### Faculty Portal
Teaching assignments, class lists, attendance, grade submission, schedules,
announcements, academic records.

### Registrar
Student records, enrollment, academic programs, curricula, courses,
sections, grades, academic records, document requests.

### Academic Leadership
Program monitoring, faculty assignments, student performance, curriculum,
academic reporting, program management.

### Executive Leadership
Institutional dashboards, academic indicators, enrollment reports,
operational reports, governance information.

### IT Administration
Users, roles, Microsoft identities, SSO synchronization, audit logs,
account status, service integration.

## What Exists Today (Phase 1)

- `/portal/dashboard` — a shell showing the signed-in user's name and a
  read-only preview of the Phase 4 module groups above, each labeled
  "Planned." Intentionally not expanded during Phase 1.
- `/portal/profile` — displays the resolved Microsoft identity
  (`displayName`, `userPrincipalName`, `tenantId`, `entraObjectId`) once
  Phase 2 SSO is active; empty today since no one can sign in yet.
- `ProtectedRoute` guarding both, redirecting unauthenticated visitors to `/login`.

Neither page talks to a backend — there isn't one yet, and building one is
explicitly out of scope for Phase 1.

## Data Model Direction

See `src/auth/identity.ts` for the `PccUser` interface — the intended
shape of a durable PCC identity record once a Phase 3/4 backend exists,
keyed by `tenantId + entraObjectId` (never email/username alone; see
[AUTHENTICATION_ARCHITECTURE.md](AUTHENTICATION_ARCHITECTURE.md)). Fields
like `studentNumber`, `employeeNumber`, `department`, and
`academicProgram` are modeled but not populated by anything today.

## Do Not Begin Early

Do not start Phase 2 activities (Entra tenant configuration, app
registration, real Client ID/Tenant ID requests, Graph integration) until
Phase 1 is explicitly signed off and Phase 2 is explicitly instructed. Do
not start Phase 4 module work before Phases 2–3 give it an identity and
role to build against — building a grade-submission UI with nothing to
authenticate it against is wasted work that will need to be redone.
