import type { HistoryMilestone } from "@/content/history";

export function Timeline({ milestones }: { milestones: HistoryMilestone[] }) {
  return (
    <ol className="relative border-l-2 border-pcc-green-200 pl-6">
      {milestones.map((milestone) => (
        <li key={`${milestone.year}-${milestone.title}`} className="mb-10 last:mb-0">
          <span
            aria-hidden="true"
            className="absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-2 border-white bg-pcc-green-600"
          />
          <p className="text-sm font-semibold uppercase tracking-wide text-pcc-green-600">
            {milestone.year}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-pcc-green-950">
            {milestone.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-pcc-green-900/80">
            {milestone.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
