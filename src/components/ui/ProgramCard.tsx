import { Link } from "react-router-dom";
import type { AcademicProgram } from "@/content/programs";

export function ProgramCard({ program }: { program: AcademicProgram }) {
  return (
    <Link
      to={`/academics/${program.slug}`}
      className="group flex flex-col rounded-xl border border-pcc-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-pcc-green-300 hover:shadow-md"
    >
      <span className="text-xs font-semibold uppercase tracking-wide text-pcc-green-600">
        {program.discipline}
      </span>
      <h3 className="mt-2 text-lg font-semibold text-pcc-green-950 group-hover:text-pcc-green-700">
        {program.name}
      </h3>
      <p className="mt-1 text-sm font-medium text-pcc-green-700">
        {program.abbreviation}
        {program.majors && program.majors.length > 0 && (
          <span className="font-normal text-pcc-green-900/60">
            {" "}
            — Majors in {program.majors.join(", ")}
          </span>
        )}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-pcc-green-900/75">
        {program.description}
      </p>
      <p className="mt-4 text-xs font-medium text-pcc-green-900/60">
        CHED Reference: {program.cmoReference}
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pcc-green-700">
        View program details
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
          <path d="M7.5 4.5 13 10l-5.5 5.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  );
}
