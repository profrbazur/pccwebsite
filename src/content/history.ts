/** Source: source/PCC_PROFILE-FINAL.docx §5 Historical Legacy & Track Record of Leadership. */
export const foundingStory = {
  conceptualizedYear: 1968,
  conceptualizedBy: {
    name: "Dr. Pedro T. Orata",
    honorific: "Father of Barrio High Schools and Community Colleges",
  },
  conceptOrigin:
    "The concept for PCC emerged during Dr. Pedro T. Orata's visit to Polangui General Comprehensive High School (PGCHS).",
  founders: [
    { name: "Mrs. Aurora R. Encisa", role: "Principal" },
    { name: "Hon. Conrado Sabater", role: "Mayor" },
    { name: "Jose S. Barquez, Sr.", role: "GPTA President" },
  ],
  establishedBy: "Municipal Council Resolution No. 27, s. 1968",
  opened: "Academic Year 1969–1970",
};

export interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
}

export const historyTimeline: HistoryMilestone[] = [
  {
    year: "1968",
    title: "Conceptualized",
    description:
      "PCC was conceptualized by Dr. Pedro T. Orata, the Father of Barrio High Schools and Community Colleges, during his visit to Polangui General Comprehensive High School (PGCHS).",
  },
  {
    year: "1968",
    title: "Officially Established",
    description:
      "Supported by Principal Mrs. Aurora R. Encisa, Mayor Conrado Sabater, and GPTA President Jose S. Barquez, Sr., PCC was officially established under Municipal Council Resolution No. 27, s. 1968.",
  },
  {
    year: "1969–1970",
    title: "Opened Its Doors",
    description:
      "Polangui Community College opened for its first academic year, beginning its role as the first Local Community College in Southeastern Philippines.",
  },
  {
    year: "2020",
    title: "CHED Institutional Recognition",
    description:
      "PCC was awarded CHED Institutional Recognition via Commission en Banc Recognition No. 380-2020.",
  },
  {
    year: "Present",
    title: "Free Higher Education Grantee",
    description:
      "PCC operates as a Free Higher Education Grantee under R.A. 10931, with 100% Certificate of Program Compliance (COPC) across its degree programs.",
  },
];
