/**
 * Verified fields (name, abbreviation, majors, cmoReference, discipline) are
 * sourced directly from source/PCC_PROFILE-FINAL.docx §3 Academic Program
 * Portfolio. `description` and `careerPaths` are supporting website copy
 * written from the academic discipline, not official PCC claims — do not
 * present them as regulatory-approved outcomes. See
 * docs/CONTENT_SOURCE_AUDIT.md.
 *
 * Do not add programs beyond this list without another authoritative PCC
 * source (e.g. BSIT, BSCS, BSA, BSComm, ComputerEngineering are NOT verified
 * PCC offerings and must not be invented).
 */
export type AcademicDiscipline =
  | "Teacher Education"
  | "Business and Agriculture"
  | "Public Governance"
  | "Criminology";

export interface AcademicProgram {
  slug: string;
  name: string;
  abbreviation: string;
  discipline: AcademicDiscipline;
  majors?: string[];
  cmoReference: string;
  description: string;
  careerPaths: string[];
}

export const academicPrograms: AcademicProgram[] = [
  {
    slug: "bachelor-secondary-education",
    name: "Bachelor of Secondary Education",
    abbreviation: "BSED",
    discipline: "Teacher Education",
    majors: ["English", "Filipino", "Social Studies", "Values Education"],
    cmoReference: "CMO No. 75, s. 2017",
    description:
      "Prepares future secondary-level educators with subject-matter mastery in their chosen major, grounded in pedagogy, curriculum development, and field-based teaching practice.",
    careerPaths: [
      "Secondary school teacher",
      "Curriculum development",
      "Educational content development",
    ],
  },
  {
    slug: "bachelor-physical-education",
    name: "Bachelor of Physical Education",
    abbreviation: "BPED",
    discipline: "Teacher Education",
    cmoReference: "CMO No. 80, s. 2017",
    description:
      "Develops educators in physical education, sports science fundamentals, and health and wellness instruction for school and community settings.",
    careerPaths: [
      "Physical education teacher",
      "Sports and wellness coordination",
      "Coaching and athletics program support",
    ],
  },
  {
    slug: "bachelor-technology-livelihood-education",
    name: "Bachelor of Technology and Livelihood Education",
    abbreviation: "BTLED",
    discipline: "Teacher Education",
    cmoReference: "CMO No. 78, s. 2017",
    description:
      "Trains educators to teach technology and livelihood education, combining technical-vocational skills with instructional methodology for secondary education.",
    careerPaths: [
      "TLE teacher",
      "Livelihood skills training",
      "Technical-vocational instruction support",
    ],
  },
  {
    slug: "bachelor-technical-vocational-teacher-education",
    name: "Bachelor of Technical-Vocational Teacher Education",
    abbreviation: "BTVTED",
    discipline: "Teacher Education",
    cmoReference: "CMO No. 79, s. 2017",
    description:
      "Prepares instructors for technical-vocational education and training (TVET), bridging industry-relevant technical skills with teaching competence.",
    careerPaths: [
      "TVET instructor",
      "Skills training and assessment",
      "Workforce development programs",
    ],
  },
  {
    slug: "bs-entrepreneurship",
    name: "Bachelor of Science in Entrepreneurship",
    abbreviation: "BS ENTREP",
    discipline: "Business and Agriculture",
    cmoReference: "CMO No. 18, s. 2017",
    description:
      "Builds business acumen and venture-creation skills, covering business planning, marketing, finance, and enterprise management for local and regional markets.",
    careerPaths: [
      "Business owner / entrepreneur",
      "Business development",
      "Marketing and sales",
    ],
  },
  {
    slug: "bs-agribusiness",
    name: "Bachelor of Science in Agribusiness",
    abbreviation: "BSAB",
    discipline: "Business and Agriculture",
    cmoReference: "CMO No. 24, s. 2007",
    description:
      "Combines agricultural science with business management, preparing graduates to manage agri-enterprises and support the region's agriculture-driven economy.",
    careerPaths: [
      "Agribusiness management",
      "Farm and cooperative management",
      "Agricultural extension and supply chain roles",
    ],
  },
  {
    slug: "public-administration",
    name: "Bachelor in Public Administration",
    abbreviation: "BPA",
    discipline: "Public Governance",
    cmoReference: "CMO No. 6, s. 2010",
    description:
      "Prepares graduates for public service careers, covering governance, public policy, and administration relevant to local government and community institutions.",
    careerPaths: [
      "Local government service",
      "Public sector administration",
      "Community and civic organizations",
    ],
  },
  {
    slug: "bs-criminology",
    name: "Bachelor of Science in Criminology",
    abbreviation: "BS Crim",
    discipline: "Criminology",
    cmoReference: "CMO No. 5, s. 2018",
    description:
      "Prepares graduates for careers in law enforcement, criminal justice, and public safety, covering criminal law, investigation, and forensic fundamentals.",
    careerPaths: [
      "Law enforcement",
      "Criminal justice and corrections",
      "Public safety and security management",
    ],
  },
];

export const academicDisciplines: AcademicDiscipline[] = [
  "Teacher Education",
  "Business and Agriculture",
  "Public Governance",
  "Criminology",
];
