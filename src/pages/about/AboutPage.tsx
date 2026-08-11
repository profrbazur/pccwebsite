import { Link } from "react-router-dom";
import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GoalCard } from "@/components/ui/GoalCard";
import { Reveal } from "@/components/ui/Reveal";
import { institution } from "@/content/institution";
import { developmentalGoals } from "@/content/goals";

const subPages = [
  { label: "History", href: "/about/history", description: "How PCC began in 1968 and grew into a CHED-recognized institution." },
  { label: "Vision & Mission", href: "/about/vision-mission", description: "The institutional commitments that guide PCC's direction." },
  { label: "Governance", href: "/about/governance", description: "How PCC is governed under the LGU of Polangui, Albay." },
  { label: "Leadership", href: "/about/leadership", description: "The administrators and executive leaders who have shaped PCC." },
  { label: "Identity & Seal", href: "/about/identity", description: "The meaning behind the PCC seal and its symbolism." },
];

export function AboutPage() {
  return (
    <>
      <Seo
        title="About"
        description={institution.positioning}
        path="/about"
      />
      <PageHero
        eyebrow="About PCC"
        title="Polangui Community College"
        breadcrumbs={[{ label: "About" }]}
        description={institution.positioning}
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {subPages.map((page) => (
            <Link
              key={page.href}
              to={page.href}
              className="group flex flex-col rounded-xl border border-pcc-green-100 bg-white p-6 shadow-sm transition-all duration-200 ease-standard hover:-translate-y-0.5 hover:border-pcc-green-300 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold text-pcc-green-950 group-hover:text-pcc-green-700">
                {page.label}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-pcc-green-900/75">
                {page.description}
              </p>
            </Link>
          ))}
        </Reveal>
      </section>

      <section className="bg-pcc-green-50/60">
        <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Institutional Direction" title="Six developmental goals" align="center" />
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
