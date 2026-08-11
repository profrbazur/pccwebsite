interface LeadershipCardProps {
  name: string;
  title: string;
  period?: string;
}

export function LeadershipCard({ name, title, period }: LeadershipCardProps) {
  const initials = name
    .replace(/^(Hon\.|Dr\.|Mr\.|Mrs\.|Ms\.)\s*/, "")
    .split(" ")
    .filter((part) => /^[A-Z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

  return (
    <div className="flex items-center gap-4 rounded-xl border border-pcc-green-100 bg-white p-5 shadow-sm">
      <span
        aria-hidden="true"
        className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-pcc-green-800 text-sm font-semibold text-white"
      >
        {initials}
      </span>
      <div>
        {period && (
          <p className="text-xs font-semibold uppercase tracking-wide text-pcc-green-600">
            {period}
          </p>
        )}
        <p className="font-semibold text-pcc-green-950">{name}</p>
        <p className="text-sm text-pcc-green-900/70">{title}</p>
      </div>
    </div>
  );
}
