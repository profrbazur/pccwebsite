/** Source: source/PCC_PROFILE-FINAL.docx §5–7. Do not alter without another authoritative PCC source. */
export interface AdministratorTerm {
  period: string;
  name: string;
  title: string;
}

export const administratorTimeline: AdministratorTerm[] = [
  { period: "1968–1980", name: "Mrs. Aurora R. Encisa", title: "College Administrator" },
  { period: "1980–1982", name: "Mr. Vicente Batbat", title: "College Administrator" },
  { period: "1982–1996", name: "Mrs. Felicitas Ll. Olundriz", title: "College Administrator" },
  { period: "1996–2003", name: "Mr. Wilfredo E. Pura", title: "College Administrator" },
  { period: "2003–2005", name: "Mrs. Coreta O. Marollano", title: "College Administrator" },
  { period: "2005–2009", name: "Mr. Osias S. Monforte", title: "College Administrator" },
  { period: "2009–2015", name: "Dr. Sancita B. Peñarubia", title: "College Administrator" },
  { period: "2015–2024", name: "Dr. Rosalinda B. Barquez", title: "College Administrator" },
  { period: "2024–2025", name: "Dr. Clyde Alexander A. Antioquia", title: "College Administrator" },
  {
    period: "2025–Present",
    name: "Dr. Cristina Catalina R. Flores",
    title: "College Administrator / President",
  },
];

/** Mayoral champions & executive leadership through PCC's history. */
export const mayoralChampions: string[] = [
  "Hon. Conrado Sabater",
  "Hon. Ireneo Sales, Jr.",
  "Hon. Rafael Lo",
  "Hon. Brett Joseph Salalima",
  "Hon. Jesus Salceda, Sr.",
  "Hon. Cherilie Mella-Sampal",
  "Hon. Andy A. Mariscotes",
  "Hon. Raymond Adrian E. Salceda",
];

export const currentBoardChairman = {
  name: "Hon. Mayor Jesciel Richard G. Salceda",
  title: "Board of Trustees Chairman (Incumbent)",
};

export const currentCollegeAdministrator = {
  name: "Dr. Cristina Catalina R. Flores",
  title: "Vice Chairperson / College Administrator (President)",
};

/**
 * Organizational structure, verified from the "BOT Approved Revision of the
 * Organizational Structure and Staffing Pattern of Polangui Community
 * College" chart embedded in the source DOCX. Presented as an image
 * (src/assets/images/pcc-org-chart.jpg) with this text summary as an
 * accessible fallback/complement — do not invent officer names not shown
 * on the chart.
 */
export const organizationalStructure = {
  chartImageAlt:
    "BOT-approved organizational structure and staffing pattern of Polangui Community College, showing the Board of Trustees, Board Secretary, President, five presidential directors/coordinators, the Vice President for Academic Affairs and Vice President for Administration and Support Services with their respective divisions, and the LGU office liaisons, down to students.",
  tiers: [
    {
      label: "Governance",
      units: ["Board of Trustees", "Board Secretary", "President"],
    },
    {
      label: "Reporting to the President",
      units: [
        "Quality Assurance Director",
        "Research, Extension and Production Director",
        "Gender and Development (GAD) / VAWC Coordinator",
        "Linkages and Internationalization Coordinator",
        "School-Based Disaster Risk Reduction and Mgt. Coordinator",
      ],
    },
    {
      label: "Vice President for Academic Affairs",
      units: [
        "Academic Division — Deans (Teacher Education, Business & Management, Criminal Justice Education) → Program Chairperson → Faculty",
        "Academic Support Division — Registrar (Students Records-in-Charge & Archiving, board and non-board courses)",
        "Director for Student Affairs and Services — Student Activities, Prefect of Discipline, NSTP Coordinator, College Student Council, College-Based Organizations, Student Services, Guidance & Counselling, Library Services, Students Assistance & Scholarships, Dept.-Based Organizations",
      ],
    },
    {
      label: "Vice President for Administration and Support Services",
      units: [
        "Human Resource Division — Human Resource and Records-in-Charge",
        "Finance and Management Division — Cashier, Accounting",
        "General Services and Physical Facilities Division — Director of Laboratories & Supply Officer, Security Services & Health Services, Janitorial Services",
        "LGU Offices Liaison (BAC, GSO, MBO, MTO, HRMO, MPDO, Accounting, Engineering, and other necessary offices)",
      ],
    },
    {
      label: "Community",
      units: ["Students"],
    },
  ],
};
