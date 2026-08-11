/**
 * Core institutional facts. Source: source/PCC_PROFILE-FINAL.docx
 * (body text + the embedded letterhead image). See docs/CONTENT_SOURCE_AUDIT.md.
 */
export const institution = {
  name: "Polangui Community College",
  shortName: "PCC",
  tagline:
    "Empowering the Youth, Transforming Communities: Pioneering Quality & Accessible Higher Education",
  heroHeadline: "Empowering the Youth. Transforming Communities.",
  positioning:
    "Polangui Community College stands as the premier local government-funded higher education institution in Polangui, Albay, and holds the distinction of being the first Local Community College in the Southeastern Philippines.",

  founded: 1968,
  opened: "Academic Year 1969–1970",
  establishedBy: "Municipal Council Resolution No. 27, s. 1968",

  campusAddress: "Zone 1, Alnay, Polangui, Albay, Philippines",
  region: "Region V – Bicol",
  municipality: "Municipality of Polangui",
  province: "Albay",
  country: "Philippines",

  // Public contact number — from the DOCX letterhead image, verified. PCC
  // should confirm this is still current before public launch. Do not add
  // another number until PCC supplies one (see docs/PROJECT_DECISIONS.md).
  contactPhone: "0968-400-1400",

  // Official public inquiry address as of the Phase 1 scope lock
  // (docs/PROJECT_DECISIONS.md). Supersedes the letterhead's Yahoo address
  // for anything the website shows publicly — see historicalContactEmail
  // and docs/CONTENT_SOURCE_AUDIT.md for the traceability trail.
  contactEmail: "inquiry@polanguicommunitycollege.edu.ph",

  // The letterhead-verified address from source/PCC_PROFILE-FINAL.docx.
  // Kept for audit history only — do not surface this on public pages.
  historicalContactEmail: "pcc_albay@yahoo.com",

  legacyWebpage: "www.pcc.unaux.com",

  productionDomain: "polanguicommunitycollege.edu.ph",
  futureEmailDomain: "@polanguicommunitycollege.edu.ph",

  // Microsoft 365 / Entra ID development & SSO-testing domain only — never
  // PCC's public-facing domain, never used for real student/staff data.
  // See docs/PROJECT_DECISIONS.md §Domain Environment Rule.
  developmentSsoDomain: "polanguisandbox.online",

  mission:
    "Polangui Community College commits to provide high quality education and training that is anchored on the pursuit of excellence and driven by service and integrity. It shall produce globally competitive graduates driven by applied research, conscious environmental stewardship and responsive approaches that elevate quality community norms and rising standards of productive effort and humane conduct.",

  vision:
    "A transformative community college whose graduates are unrestrained by limitations and boundaries soaring with innovations, meaningful processes and functionality beyond generations towards unfamiliar shores yet produces an expansive community.",

  recognition: {
    chedRecognitionNo: "380-2020",
    chedRecognitionLabel: "CHED Institutional Recognition (Commission en Banc Recognition No. 380-2020)",
    freeHigherEducationAct: "Republic Act No. 10931",
    freeHigherEducationActLabel:
      "Universal Access to Quality Tertiary Education Act",
    copcCompliance:
      "100% Certificate of Program Compliance (COPC) across degree programs",
  },

  sealSymbolism: [
    {
      title: "Concentric Circles",
      description:
        "Symbolize wholeness and the total development of students into well-rounded individuals.",
    },
    {
      title: "The Book & Torch",
      description:
        "Depict a house of wisdom and enlightenment spreading light to young visionaries.",
    },
    {
      title: "Mt. Mayon",
      description:
        "Serves as an inspiration of strength in reaching out and beauty in dedicated community service.",
    },
    {
      title: "Green",
      description:
        "Denotes life and community growth — the 'green grass of home.'",
    },
    {
      title: "White",
      description: "Symbolizes pure sincerity of service in education.",
    },
  ],

  governanceStatement:
    "Polangui Community College continues to operate as an institution of academic excellence under the dynamic governance of the Local Government Unit of Polangui, Albay.",

  boardChairman: {
    name: "Hon. Mayor Jesciel Richard G. Salceda",
    title: "Board of Trustees Chairman",
  },
  collegeAdministrator: {
    name: "Dr. Cristina Catalina R. Flores",
    title: "Vice Chairperson / College Administrator (President)",
  },
} as const;
