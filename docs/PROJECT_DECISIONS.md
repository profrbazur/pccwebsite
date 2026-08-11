# PCC PROJECT DECISIONS

This file is the permanent record of major project-direction decisions —
read this first when picking the project back up after a gap. Individual
docs (README, CONTENT_SOURCE_AUDIT, AUTHENTICATION_ARCHITECTURE,
FUTURE_PORTAL_ROADMAP) go into detail; this file is the fast, authoritative
summary that must not drift or be forgotten.

## Current Phase

**Phase 1 — Public / Static Website**

## Phase 1 Objective

Complete, validate, polish, and obtain stakeholder satisfaction with the
official PCC public website before implementing live identity integration.
Phase 1 is "done" when the project owner can look at the site and say
*"Satisfied na ako sa static website. Let's start Microsoft SSO."*

## Phase 2

**Microsoft 365 / Microsoft Entra ID Single Sign-On.**

Phase 2 begins only after explicit approval. Until then: no Entra tenant
configuration, no app registration, no Client ID/Tenant ID/Client Secret
requests, no Graph integration, no production redirect URIs, no real
authentication troubleshooting. See §Phase 1 Authentication Rule below.

## Public Website Domain

`polanguicommunitycollege.edu.ph`

## Official Public Inquiry Email

`inquiry@polanguicommunitycollege.edu.ph`

Supersedes the source DOCX letterhead's `pcc_albay@yahoo.com` for anything
the website shows publicly. The Yahoo address is preserved for traceability
in `docs/CONTENT_SOURCE_AUDIT.md` and `institution.ts#historicalContactEmail`
— it was never erased, just retired from public-facing use.

## Current Public Contact Number

`0968-400-1400`

The only public contact number until PCC supplies another. Do not invent or
add a second number.

## PCC Campus

Verified from the source DOCX letterhead as `Zone 1, Alnay, Polangui,
Albay, Philippines`, which is what `institution.ts#campusAddress` and every
page that renders it use. (`Alnay, Polangui, Albay, Philippines` is the
shorthand form used in casual references throughout this project's docs
and briefs — same location, the "Zone 1" prefix is just the more precise
verified form and is kept on-site rather than dropped.)

## Microsoft 365 Development / Sandbox Domain

`polanguisandbox.online`

For development and SSO testing **only** — Entra test tenant/identities,
`/auth/callback` validation, role-mapping development. Never presented as
PCC's official domain, never used for real student/staff data.

## Microsoft 365 Production Domain

`polanguicommunitycollege.edu.ph`

Used once PCC's actual Microsoft 365 environment is ready. Production
identities are expected to eventually look like
`user@polanguicommunitycollege.edu.ph`.

## Domain Environment Rule

```text
DEVELOPMENT / SSO TESTING
polanguisandbox.online

PRODUCTION / LIVE PCC
polanguicommunitycollege.edu.ph
```

These must never be confused. Authentication/configuration code reads
tenant/domain values from environment variables (`VITE_MICROSOFT_TENANT_ID`,
etc. — see `.env.example`); neither domain is hardcoded anywhere in the
codebase, so switching between sandbox and production is a config change,
not a code change.

## Authentication Strategy

Future PCC Portal authentication will primarily use Microsoft 365 /
Microsoft Entra ID.

## Durable Microsoft Identity Mapping

Future application identities must use:

`tenantId + entraObjectId`

and NOT email/UPN alone as the immutable identity — both can change without
the underlying Microsoft 365 account changing. See
`src/auth/identity.ts` and `docs/AUTHENTICATION_ARCHITECTURE.md`.

## Phase 1 Authentication Rule

Microsoft SSO architecture remains scaffolded and visible (`/login`, the
Sign in with Microsoft button, `/auth/callback`, `ProtectedRoute`, the
`tenantId + entraObjectId` identity model) — none of it is being removed.
But no live Entra configuration is performed during Phase 1: no tenant,
no app registration, no real Client ID/Tenant ID, no redirect URI beyond
the local-dev placeholder in `.env.example`. The Microsoft sign-in button
stays visibly present but disabled, with copy explaining SSO activates once
PCC's Microsoft 365 environment is ready — never a fake or simulated
successful sign-in.

## Portal Scope

The full School Management Portal is NOT part of Phase 1. `/portal/dashboard`
and `/portal/profile` remain minimal shells, clearly labeled as future
services — no enrollment, grades, schedules, attendance, faculty load,
registrar operations, student records, admin modules, or Graph integration
during this phase.

## Source of Institutional Facts

The supplied official PCC DOCX profile (`source/PCC_PROFILE-FINAL.docx`,
including its embedded letterhead, seal, campus photo, and org chart
images) remains the primary institutional source. See
`docs/CONTENT_SOURCE_AUDIT.md` for the verified/supporting/placeholder
classification of every fact on the site.
