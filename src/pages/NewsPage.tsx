import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { NewsCard } from "@/components/ui/NewsCard";
import { Reveal } from "@/components/ui/Reveal";
import { demoNews } from "@/content/news";

export function NewsPage() {
  return (
    <>
      <Seo
        title="News"
        description="News and announcements from Polangui Community College."
        path="/news"
      />
      <PageHero
        eyebrow="News & Events"
        title="News"
        breadcrumbs={[{ label: "News" }]}
        description="The articles below are demo content pending a real CMS/API/SharePoint connection — they are clearly marked as such."
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {demoNews.map((article) => (
            <NewsCard key={article.slug} article={article} />
          ))}
        </Reveal>
      </section>
    </>
  );
}
