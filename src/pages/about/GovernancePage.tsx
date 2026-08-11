import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { FadeImage } from "@/components/ui/FadeImage";
import orgChart from "@/assets/images/pcc-org-chart.jpg";
import { institution } from "@/content/institution";
import { organizationalStructure } from "@/content/leadership";

export function GovernancePage() {
  return (
    <>
      <Seo
        title="Governance"
        description="How Polangui Community College is governed under the Local Government Unit of Polangui, Albay."
        path="/about/governance"
      />
      <PageHero
        eyebrow="About PCC"
        title="Governance"
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Governance" }]}
        description={institution.governanceStatement}
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-pcc-green-100 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-pcc-green-600">
              {institution.boardChairman.title}
            </p>
            <p className="mt-2 text-lg font-semibold text-pcc-green-950">
              {institution.boardChairman.name}
            </p>
          </div>
          <div className="rounded-xl border border-pcc-green-100 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-pcc-green-600">
              {institution.collegeAdministrator.title}
            </p>
            <p className="mt-2 text-lg font-semibold text-pcc-green-950">
              {institution.collegeAdministrator.name}
            </p>
          </div>
        </Reveal>
      </section>

      <section className="bg-pcc-green-50/60">
        <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Organizational Structure"
              title="PCC Organizational Structure"
              description="BOT-approved revision of the organizational structure and staffing pattern of Polangui Community College."
            />
            <div className="mt-8 overflow-x-auto rounded-xl border border-pcc-green-100 bg-white p-4 shadow-sm">
              <FadeImage
                src={orgChart}
                alt={organizationalStructure.chartImageAlt}
                className="mx-auto min-w-[900px]"
                width={2048}
                height={1400}
              />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {organizationalStructure.tiers.map((tier) => (
                <div key={tier.label} className="rounded-xl border border-pcc-green-100 bg-white p-6 shadow-sm">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-pcc-green-600">
                    {tier.label}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {tier.units.map((unit) => (
                      <li key={unit} className="flex gap-2 text-sm text-pcc-green-900/80">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-pcc-green-500" />
                        <span>{unit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
