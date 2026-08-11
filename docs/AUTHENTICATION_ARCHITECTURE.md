# Authentication Architecture

> **Phase 1 status:** this architecture is fully scaffolded but
> deliberately not connected to a live Entra tenant. No app registration,
> Client ID, Tenant ID, or Client Secret has been requested or configured.
> Activating this is Phase 2 work, which begins only on explicit
> instruction — see [PROJECT_DECISIONS.md](PROJECT_DECISIONS.md).

## Overview

`/login` offers two authentication paths:

1. **PCC Account** (username/password) — a non-production scaffold. There
   is no identity backend yet, so submitting the form never fakes a
   successful sign-in; it explains the real status instead
   (`src/components/auth/LoginForm.tsx`).
2. **Sign in with Microsoft** — a real Microsoft Entra ID (Azure AD)
   integration via MSAL, architecturally complete and ready to point at a
   tenant once Phase 2 begins
   (`src/components/auth/MicrosoftSignInButton.tsx`).

This document covers the Microsoft path, since that's the long-term
authentication direction for PCC's digitization.

## Libraries

- `@azure/msal-browser` — the underlying MSAL.js v3 client
- `@azure/msal-react` — installed for future use with `<MsalProvider>` /
  `useMsal()` if portal modules need deeper MSAL integration; the current
  implementation talks to `PublicClientApplication` directly through a
  small wrapper (see below) so the public site never pays MSAL's bundle
  cost on pages that don't need it

## Why MSAL is lazy-loaded

`src/auth/ssoStatus.ts` reads the three `VITE_MICROSOFT_*` env vars with
**zero** import of `@azure/msal-browser`, so `AuthContext` (which wraps the
entire app in `main.tsx`) can decide whether SSO is configured without
pulling MSAL into the shared bundle. The actual library is loaded via
`import()` inside `src/auth/msalClient.ts#getMsalInstance()`, which is only
called when a user opens `/login`, `/auth/callback`, or a protected
`/portal/*` route. Confirmed in `npm run build` output: MSAL lands in its
own ~300KB chunk, separate from the ~185KB shared chunk every public page loads.

## Token Flow

```text
PCC Website
    ↓
Portal (nav item, always visible)
    ↓
/login
    ↓
Sign in with Microsoft  →  MicrosoftSignInButton → useAuth().signInWithMicrosoft()
    ↓
msalInstance.loginRedirect(loginRequest)   [scopes: openid, profile, User.Read]
    ↓
Microsoft Entra ID (tenant login page)
    ↓
PCC Microsoft 365 Account authenticates
    ↓
Redirect back to VITE_MICROSOFT_REDIRECT_URI  →  /auth/callback
    ↓
AuthContext (mounted at app root) calls msalInstance.handleRedirectPromise()
    ↓
Resolve PCC User Identity  →  AccountInfo → AuthenticatedMicrosoftIdentity
    ↓
/auth/callback navigates to /portal/dashboard (or back to /login on failure)
    ↓
ProtectedRoute guards all /portal/* routes going forward
```

`AuthCallbackPage` (`src/pages/AuthCallbackPage.tsx`) is the literal landing
point for the redirect; it shows a loading state while `AuthContext`
resolves the redirect promise, then forwards the user.

## Configuration

Set in `.env.local` (see `.env.example`):

```env
VITE_MICROSOFT_CLIENT_ID=
VITE_MICROSOFT_TENANT_ID=
VITE_MICROSOFT_REDIRECT_URI=http://localhost:5173/auth/callback
```

These are safe to expose in the browser bundle — MSAL public client
applications (SPAs) never hold a client secret. If a backend is added
later to call Microsoft Graph with **application** permissions (not just
delegated user permissions), it would need its own confidential-client
credentials — documented as commented-out placeholders at the bottom of
`.env.example` (`MICROSOFT_CLIENT_SECRET`, never prefixed with `VITE_`,
never committed).

Until `VITE_MICROSOFT_CLIENT_ID` and `VITE_MICROSOFT_TENANT_ID` are both
set — which, per the Phase 1 scope lock, is intentional and should stay
unset until Phase 2 — `isMicrosoftSsoConfigured` is `false`, and the
Microsoft sign-in button stays visible but disabled with the message
*"Microsoft 365 Single Sign-On will be available when PCC's Microsoft 365
environment is activated."* The app never simulates a successful Microsoft
sign-in.

## Durable Identity: tenantId + Entra Object ID

**Do not** key a PCC identity on email, User Principal Name, or username —
all three can change (name correction, marriage, department transfer,
tenant rename) without the underlying account changing. The Entra
**Object ID** is immutable for the life of the account, and combined with
the **Tenant ID** it uniquely and durably identifies a Microsoft 365
account across the tenant's lifetime.

`src/auth/identity.ts` documents both shapes:

- `AuthenticatedMicrosoftIdentity` — what's actually available client-side
  today from an MSAL `AccountInfo` (`tenantId`, `localAccountId` as
  `entraObjectId`, `username` as `userPrincipalName`, `name` as
  `displayName`).
- `PccUser` — the conceptual future domain record once a backend exists,
  keyed by `tenantId + entraObjectId` with `userPrincipalName`/`email` as
  *mutable display fields only*, never as the primary key. Not persisted
  anywhere today; this interface exists so the eventual migration is
  designed deliberately rather than retrofitted.

`/portal/profile` displays the resolved `tenantId` and `entraObjectId` from
the current session specifically to make this pairing visible.

## Route Protection

`src/components/auth/ProtectedRoute.tsx` wraps the `/portal` route tree in
`App.tsx`. Today, since there is no production identity backend, any
unauthenticated visitor to `/portal/*` is redirected to `/login`. Once a
backend exists to resolve `PccUser` records and roles, this is the natural
place to add role-based checks (e.g. redirect students away from
Registrar-only routes) without changing the routing table shape.

## Security Boundaries

- No client secret ever appears in browser code or `VITE_`-prefixed env vars.
- MSAL cache is `sessionStorage` (cleared when the browser tab closes),
  not `localStorage`, to reduce the window for token theft via XSS.
- PII is never logged — the MSAL logger callback in
  `src/auth/msalConfig.ts` explicitly drops any log line where
  `containsPii` is true.
- Session handling for the traditional PCC Account path does not exist
  yet by design (see above) — there is nothing to secure because there is
  no real session.
