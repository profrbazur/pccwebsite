import type { DevelopmentalGoal } from "@/content/goals";

export function GoalCard({ goal }: { goal: DevelopmentalGoal }) {
  return (
    <div className="rounded-xl border border-pcc-green-100 bg-white p-6 shadow-sm">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-pcc-green-800 text-sm font-semibold text-white">
        {goal.number}
      </span>
      <h3 className="mt-4 text-lg font-semibold text-pcc-green-950">
        {goal.title}
      </h3>
      <ul className="mt-3 space-y-2">
        {goal.items.map((item) => (
          <li key={item} className="flex gap-2 text-sm text-pcc-green-900/80">
            <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-pcc-green-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
