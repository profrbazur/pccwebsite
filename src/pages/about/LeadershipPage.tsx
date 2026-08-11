import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LeadershipCard } from "@/components/ui/LeadershipCard";
import { Reveal } from "@/components/ui/Reveal";
import {
  administratorTimeline,
  currentBoardChairman,
  currentCollegeAdministrator,
  mayoralChampions,
} from "@/content/leadership";

export function LeadershipPage() {
  return (
    <>
      <Seo
        title="Leadership"
        description="The administrators and executive leaders who have guided Polangui Community College since 1968."
        path="/about/leadership"
      />
      <PageHero
        eyebrow="About PCC"
        title="Leadership"
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Leadership" }]}
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading eyebrow="Current Leadership" title="PCC Today" />
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <LeadershipCard
              name={currentBoardChairman.name}
              title={currentBoardChairman.title}
            />
            <LeadershipCard
              name={currentCollegeAdministrator.name}
              title={currentCollegeAdministrator.title}
            />
          </div>
        </Reveal>
      </section>

      <section className="bg-pcc-green-50/60">
        <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Chronology of Institutional Stewards"
              title="PCC Administrators, 1968–Present"
            />
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {administratorTimeline.map((admin) => (
                <LeadershipCard
                  key={admin.period}
                  period={admin.period}
                  name={admin.name}
                  title={admin.title}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Executive Leadership"
            title="Mayoral Champions Through PCC's History"
            description="Local executive leadership who have supported PCC over the decades."
          />
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {mayoralChampions.map((name) => (
              <li
                key={name}
                className="rounded-lg border border-pcc-green-100 bg-white px-4 py-3 text-sm font-medium text-pcc-green-950 shadow-sm"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
