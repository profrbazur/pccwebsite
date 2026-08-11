import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { Timeline } from "@/components/ui/Timeline";
import { Reveal } from "@/components/ui/Reveal";
import { foundingStory, historyTimeline } from "@/content/history";

export function HistoryPage() {
  return (
    <>
      <Seo
        title="History"
        description="The founding story of Polangui Community College, established in 1968 as the first Local Community College in Southeastern Philippines."
        path="/about/history"
      />
      <PageHero
        eyebrow="About PCC"
        title="Our History"
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "History" }]}
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <h2 className="text-xl font-semibold text-pcc-green-950">The Founding Story</h2>
            <p className="mt-4 text-sm leading-relaxed text-pcc-green-900/80">
              PCC was conceptualized in {foundingStory.conceptualizedYear} by{" "}
              <strong>{foundingStory.conceptualizedBy.name}</strong>, known as
              the &ldquo;{foundingStory.conceptualizedBy.honorific}.&rdquo;{" "}
              {foundingStory.conceptOrigin}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-pcc-green-900/80">
              The founding was supported by:
            </p>
            <ul className="mt-2 space-y-1.5">
              {foundingStory.founders.map((founder) => (
                <li key={founder.name} className="text-sm text-pcc-green-900/80">
                  <span className="font-medium text-pcc-green-950">{founder.name}</span> — {founder.role}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-pcc-green-900/80">
              PCC was officially established through{" "}
              <strong>{foundingStory.establishedBy}</strong> and opened for{" "}
              <strong>{foundingStory.opened}</strong>.
            </p>
          </div>

          <div className="lg:col-span-2">
            <Timeline milestones={historyTimeline} />
          </div>
        </Reveal>
      </section>
    </>
  );
}
