# Content Source Audit

Every fact on this website is classified as **Verified**, **Supporting
Copy**, or **Placeholder** (see `src/content/types.ts` for the type
definition used to tag content in code). This document is the audit trail
for that classification.

Source document: `source/PCC_PROFILE-FINAL.docx` (including its embedded
letterhead image, seal image, campus photo, and organizational chart
image).

## Verified (directly from the source DOCX)

| Fact | Where used |
|---|---|
| Institution name, short name "PCC" | `src/content/institution.ts` |
| Tagline: "Empowering the Youth, Transforming Communities: Pioneering Quality & Accessible Higher Education" | Homepage hero, `institution.ts` |
| Founded 1968, opened AY 1969–1970 | Homepage, History, `institution.ts` |
| Established by Municipal Council Resolution No. 27, s. 1968 | History page |
| Campus address: Zone 1, Alnay, Polangui, Albay, Philippines | Footer, Contact page |
| CHED Institutional Recognition — Commission en Banc Recognition No. 380-2020 | Homepage, `institution.ts` |
| Free Higher Education Grantee — R.A. 10931 | Homepage, `institution.ts` |
| 100% COPC compliance across degree programs | Homepage, `institution.ts` |
| Mission statement (verbatim) | Homepage, Vision & Mission page |
| Vision statement (verbatim) | Homepage, Vision & Mission page |
| Six Developmental Goals & Objectives (verbatim sub-items) | Homepage, About, Vision & Mission — `src/content/goals.ts` |
| PCC Seal symbolism (concentric circles, book & torch, Mt. Mayon, green, white) | Identity & Seal page — `institution.ts` |
| 8 academic programs, abbreviations, majors, CHED CMO references | Academics — `src/content/programs.ts` |
| Founding story (Dr. Pedro T. Orata, Mrs. Aurora R. Encisa, Mayor Conrado Sabater, Jose S. Barquez Sr.) | History — `src/content/history.ts` |
| Administrator timeline, 1968–Present (10 administrators) | Leadership — `src/content/leadership.ts` |
| Mayoral champions list | Leadership — `src/content/leadership.ts` |
| Current Board of Trustees Chairman (Hon. Mayor Jesciel Richard G. Salceda) and College Administrator (Dr. Cristina Catalina R. Flores) | Homepage, Governance, Leadership |
| Governance statement (LGU of Polangui, Albay) | Governance page |
| Organizational structure (BOT-approved chart image + full tier breakdown) | Governance — `src/content/leadership.ts`, `src/assets/images/pcc-org-chart.jpg` |
| Official PCC seal image | `src/assets/images/pcc-seal.jpg` — used as favicon, header/footer logo, Identity page |
| Campus building photo | `src/assets/images/pcc-campus.jpg` (compressed from the DOCX original) — Homepage hero, Login page |
| Contact phone (0968-400-1400) | **From the DOCX letterhead image, not body text.** Footer, Contact page, `institution.ts`. This remains the only public contact number until PCC supplies another — do not add a second number. |
| Legacy webpage (www.pcc.unaux.com) | Noted in `institution.ts` but not linked anywhere public-facing — informational only |

### Public inquiry email — changed at the Phase 1 scope lock

The DOCX letterhead's verified contact email is `pcc_albay@yahoo.com` — that
fact is not erased, it's preserved here for traceability. As of the Phase 1
scope-lock decision (`docs/PROJECT_DECISIONS.md`), the project owner
designated `inquiry@polanguicommunitycollege.edu.ph` as the website's
public-facing inquiry address instead, since a Yahoo address is not
appropriate as the permanent public face of an institutional website once
the `.edu.ph` domain is in use. The website (Footer, Contact page,
Admissions CTA, Privacy page, `institution.ts#contactEmail`) now uses the
institutional-domain address. `institution.ts#historicalContactEmail`
retains the original Yahoo address for anyone tracing content back to the
source DOCX.

| | Address | Status |
|---|---|---|
| Verified from source DOCX letterhead | `pcc_albay@yahoo.com` | Historical — kept in `institution.ts#historicalContactEmail`, not shown publicly |
| Current website inquiry address | `inquiry@polanguicommunitycollege.edu.ph` | **Active** — project-owner decision, `institution.ts#contactEmail` |

## Supporting Copy (written from verified direction, not invented facts)

- Program `description` and `careerPaths` in `src/content/programs.ts` —
  written from the academic discipline/CMO area, not claimed as official
  PCC program descriptions or regulatory-approved outcomes.
- Student Services category descriptions (`src/pages/StudentServicesPage.tsx`)
  — derived from Developmental Goal #2, not naming specific offices beyond
  what the org chart already shows (Guidance & Counselling, Student
  Assistance & Scholarships, etc.).
- Homepage/About narrative paragraphs connecting verified facts into
  readable copy.

## Placeholder (PCC must still supply — never presented as confirmed fact)

| Item | Where flagged in UI |
|---|---|
| Admissions requirements, freshman/transferee procedures, enrollment schedule, documentary requirements, academic calendar, FAQs | `/admissions` — all sections carry a "Placeholder" badge |
| Full contact directory by office/department | `/contact` — "Placeholder" badge |
| Campus map | `/contact` — "coming soon" placeholder box |
| Official Data Privacy Notice | `/privacy` — explicit "pending PCC approval" banner |
| News articles and events | `/news`, `/events` — every item carries a "Demo content" badge; see `src/content/news.ts` |
| Program curriculum downloads, direct admissions links | `/academics/:slug` sidebar — labeled "Coming soon" |
| Microsoft Entra tenant credentials (Client ID, Tenant ID, redirect URI) | `.env.example` — blank until PCC's IT admin registers the app |

## Explicitly NOT Invented

Per the build brief, none of the following were fabricated, and none
should be added without a new authoritative PCC source:

- Additional degree programs (BSIT, BSCS, BSA, BSComm, Computer
  Engineering, etc.)
- Additional CMO/COPC numbers beyond the 8 listed
- Additional administrators or Board members beyond the verified lists
- Tuition, fees, or admission requirements
- Phone numbers or emails beyond the one letterhead-verified pair
- Enrollment numbers, faculty counts, board exam results, rankings, or awards
