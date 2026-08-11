import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const researchPillars = [
  "Research addressing local and regional concerns",
  "Community-based participatory research",
  "Publication and dissemination of institutional research outputs",
];

const extensionPillars = [
  "Livelihood and skills development projects",
  "Collaboration with local government, NGOs, and industry",
  "Service learning and volunteerism embedded in academic programs",
];

export function ResearchExtensionPage() {
  return (
    <>
      <Seo
        title="Research & Extension"
        description="Polangui Community College's commitment to local research, community-based participatory research, and community extension partnerships."
        path="/research-extension"
      />
      <PageHero
        eyebrow="Research & Extension"
        title="Research & Community Extension"
        breadcrumbs={[{ label: "Research & Extension" }]}
        description="PCC promotes local research and innovation, and strengthens community extension and partnerships as core developmental goals."
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Local Research & Innovation" title="Research grounded in community need" />
            <ul className="mt-6 space-y-3">
              {researchPillars.map((item) => (
                <li key={item} className="flex gap-3 rounded-lg border border-pcc-green-100 bg-white p-4 text-sm text-pcc-green-900/80 shadow-sm">
                  <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-pcc-green-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading eyebrow="Community Extension & Partnerships" title="Service beyond the classroom" />
            <ul className="mt-6 space-y-3">
              {extensionPillars.map((item) => (
                <li key={item} className="flex gap-3 rounded-lg border border-pcc-green-100 bg-white p-4 text-sm text-pcc-green-900/80 shadow-sm">
                  <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-pcc-green-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </>
  );
}
