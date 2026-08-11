import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { institution } from "@/content/institution";

const placeholderSections = [
  {
    title: "Admission Requirements",
    description: "Freshman and general admission requirements will be published here once finalized by the Registrar's Office.",
  },
  {
    title: "Freshman Applications",
    description: "Step-by-step application guidance for incoming first-year students.",
  },
  {
    title: "Transferee Requirements",
    description: "Requirements and evaluation process for transferee applicants.",
  },
  {
    title: "Enrollment Schedule",
    description: "Official enrollment periods for each academic term.",
  },
  {
    title: "Documentary Requirements",
    description: "Checklist of documents needed to complete enrollment.",
  },
  {
    title: "Application Procedure",
    description: "The step-by-step process from application to enrollment confirmation.",
  },
  {
    title: "Academic Calendar",
    description: "Key academic dates for the current school year.",
  },
  {
    title: "Frequently Asked Questions",
    description: "Answers to common questions from prospective students and parents.",
  },
];

export function AdmissionsPage() {
  return (
    <>
      <Seo
        title="Admissions"
        description="Admissions information for Polangui Community College, a Free Higher Education Grantee under R.A. 10931."
        path="/admissions"
      />
      <PageHero
        eyebrow="Admissions"
        title="Join Polangui Community College"
        breadcrumbs={[{ label: "Admissions" }]}
        description="PCC is committed to accessible higher education as a Free Higher Education Grantee under R.A. 10931 — Universal Access to Quality Tertiary Education Act."
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Coming Soon"
            title="Admissions details are being finalized"
            description="The sections below are reserved layout placeholders. PCC's Registrar's Office and admissions team will supply the official requirements, procedures, and dates — nothing shown here should be treated as confirmed until published by PCC."
          />

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {placeholderSections.map((section) => (
              <div
                key={section.title}
                className="rounded-xl border border-dashed border-pcc-green-200 bg-pcc-green-50/40 p-6"
              >
                <span className="rounded-full bg-pcc-gold-500/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-pcc-gold-600">
                  Placeholder
                </span>
                <h3 className="mt-3 text-base font-semibold text-pcc-green-950">
                  {section.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pcc-green-900/70">
                  {section.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-pcc-green-100 bg-white p-6 shadow-sm">
            <h3 className="text-base font-semibold text-pcc-green-950">
              Have questions in the meantime?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-pcc-green-900/75">
              Reach out to PCC directly at{" "}
              <a href={`mailto:${institution.contactEmail}`} className="font-medium text-pcc-green-700 underline">
                {institution.contactEmail}
              </a>{" "}
              or {institution.contactPhone}.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
