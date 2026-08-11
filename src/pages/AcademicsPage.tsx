import { useMemo, useState } from "react";
import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { Reveal } from "@/components/ui/Reveal";
import { academicDisciplines, academicPrograms, type AcademicDiscipline } from "@/content/programs";

type Filter = AcademicDiscipline | "All";

export function AcademicsPage() {
  const [filter, setFilter] = useState<Filter>("All");

  const filteredPrograms = useMemo(
    () =>
      filter === "All"
        ? academicPrograms
        : academicPrograms.filter((program) => program.discipline === filter),
    [filter]
  );

  const filters: Filter[] = ["All", ...academicDisciplines];

  return (
    <>
      <Seo
        title="Academics"
        description="Explore Polangui Community College's four-year degree programs across Teacher Education, Business and Agriculture, Public Governance, and Criminology."
        path="/academics"
      />
      <PageHero
        eyebrow="Academics"
        title="Academic Programs"
        breadcrumbs={[{ label: "Academics" }]}
        description="Polangui Community College offers full four-year degree programs, all backed by official CHED Policies, Standards, and Guidelines (PSGs) and granted COPC eligibility."
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div
            role="group"
            aria-label="Filter programs by discipline"
            className="flex flex-wrap gap-2"
          >
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ease-standard active:scale-[0.98] ${
                  filter === item
                    ? "bg-pcc-green-800 text-white"
                    : "border border-pcc-green-200 text-pcc-green-900 hover:bg-pcc-green-50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div key={filter} className="mt-8 grid grid-cols-1 gap-5 animate-fade-in sm:grid-cols-2 lg:grid-cols-3">
            {filteredPrograms.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
