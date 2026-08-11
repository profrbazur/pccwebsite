import { Link, useParams } from "react-router-dom";
import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { academicPrograms } from "@/content/programs";

export function ProgramDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const program = academicPrograms.find((p) => p.slug === slug);

  if (!program) {
    return (
      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          title="Program not found"
          message="We couldn't find that academic program. It may have moved — browse the full list below."
          action={
            <Link
              to="/academics"
              className="mt-2 inline-flex items-center justify-center rounded-md bg-pcc-green-800 px-5 py-2 text-sm font-semibold text-white transition-colors duration-200 ease-standard hover:bg-pcc-green-700 active:scale-[0.98]"
            >
              View Academic Programs
            </Link>
          }
        />
      </section>
    );
  }

  return (
    <>
      <Seo
        title={`${program.name} (${program.abbreviation})`}
        description={program.description}
        path={`/academics/${program.slug}`}
      />
      <PageHero
        eyebrow={program.discipline}
        title={program.name}
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: program.abbreviation },
        ]}
        description={program.description}
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-pcc-green-950">Program Overview</h2>
            <p className="mt-3 text-sm leading-relaxed text-pcc-green-900/80">
              {program.description}
            </p>

            {program.majors && program.majors.length > 0 && (
              <>
                <h3 className="mt-8 text-base font-semibold text-pcc-green-950">Majors Offered</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {program.majors.map((major) => (
                    <li
                      key={major}
                      className="rounded-full bg-pcc-green-50 px-3 py-1 text-sm font-medium text-pcc-green-800"
                    >
                      {major}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h3 className="mt-8 text-base font-semibold text-pcc-green-950">Potential Career Paths</h3>
            <ul className="mt-3 space-y-2">
              {program.careerPaths.map((path) => (
                <li key={path} className="flex gap-2 text-sm text-pcc-green-900/80">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-pcc-green-500" />
                  <span>{path}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-xl border border-pcc-green-100 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-pcc-green-600">
              Program Facts
            </h3>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-medium text-pcc-green-900/60">Abbreviation</dt>
                <dd className="mt-0.5 font-semibold text-pcc-green-950">{program.abbreviation}</dd>
              </div>
              <div>
                <dt className="font-medium text-pcc-green-900/60">Academic Discipline</dt>
                <dd className="mt-0.5 font-semibold text-pcc-green-950">{program.discipline}</dd>
              </div>
              <div>
                <dt className="font-medium text-pcc-green-900/60">CHED Reference</dt>
                <dd className="mt-0.5 font-semibold text-pcc-green-950">{program.cmoReference}</dd>
              </div>
            </dl>

            <div className="mt-6 space-y-2 border-t border-pcc-green-100 pt-4">
              <p className="text-xs font-medium uppercase tracking-wide text-pcc-green-900/50">
                Coming soon
              </p>
              <p className="text-sm text-pcc-green-900/70">Curriculum download</p>
              <p className="text-sm text-pcc-green-900/70">Direct admissions link</p>
            </div>

            <Link
              to="/admissions"
              className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-pcc-green-800 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 ease-standard hover:bg-pcc-green-700 active:scale-[0.98]"
            >
              Explore Admissions
            </Link>
          </aside>
        </Reveal>
      </section>
    </>
  );
}
