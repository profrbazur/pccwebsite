import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GoalCard } from "@/components/ui/GoalCard";
import { Reveal } from "@/components/ui/Reveal";
import { institution } from "@/content/institution";
import { developmentalGoals } from "@/content/goals";

export function VisionMissionPage() {
  return (
    <>
      <Seo
        title="Vision & Mission"
        description="The official vision and mission of Polangui Community College."
        path="/about/vision-mission"
      />
      <PageHero
        eyebrow="About PCC"
        title="Vision & Mission"
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Vision & Mission" }]}
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-pcc-green-100 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-pcc-green-600">Mission</p>
            <p className="mt-4 text-lg leading-relaxed text-pcc-green-950">
              &ldquo;{institution.mission}&rdquo;
            </p>
          </div>
          <div className="rounded-xl border border-pcc-green-100 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-pcc-green-600">Vision</p>
            <p className="mt-4 text-lg leading-relaxed text-pcc-green-950">
              &ldquo;{institution.vision}&rdquo;
            </p>
          </div>
        </Reveal>
      </section>

      <section className="bg-pcc-green-50/60">
        <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Institutional Direction" title="Developmental Goals & Objectives" align="center" />
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {developmentalGoals.map((goal) => (
                <GoalCard key={goal.number} goal={goal} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
