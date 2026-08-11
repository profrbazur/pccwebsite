import type { NewsArticle } from "@/content/news";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <article className="flex flex-col rounded-xl border border-pcc-green-100 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <time dateTime={article.date} className="text-xs font-medium text-pcc-green-700">
          {formatDate(article.date)}
        </time>
        {article.isDemo && (
          <span className="rounded-full bg-pcc-gold-500/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-pcc-gold-600">
            Demo content
          </span>
        )}
      </div>
      <h3 className="mt-3 text-lg font-semibold text-pcc-green-950">
        {article.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-pcc-green-900/75">
        {article.excerpt}
      </p>
    </article>
  );
}
