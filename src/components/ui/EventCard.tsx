import type { CampusEvent } from "@/content/news";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function EventCard({ event }: { event: CampusEvent }) {
  return (
    <article className="flex flex-col rounded-xl border border-pcc-green-100 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <time dateTime={event.date} className="text-xs font-medium text-pcc-green-700">
          {formatDate(event.date)}
        </time>
        {event.isDemo && (
          <span className="rounded-full bg-pcc-gold-500/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-pcc-gold-600">
            Demo content
          </span>
        )}
      </div>
      <h3 className="mt-3 text-lg font-semibold text-pcc-green-950">
        {event.title}
      </h3>
      <p className="mt-1 text-sm font-medium text-pcc-green-700">{event.location}</p>
      <p className="mt-2 text-sm leading-relaxed text-pcc-green-900/75">
        {event.description}
      </p>
    </article>
  );
}
