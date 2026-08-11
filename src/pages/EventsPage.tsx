import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { EventCard } from "@/components/ui/EventCard";
import { Reveal } from "@/components/ui/Reveal";
import { demoEvents } from "@/content/news";

export function EventsPage() {
  return (
    <>
      <Seo
        title="Events"
        description="Upcoming events at Polangui Community College."
        path="/events"
      />
      <PageHero
        eyebrow="News & Events"
        title="Events"
        breadcrumbs={[{ label: "Events" }]}
        description="The events below are demo content pending a real CMS/API/SharePoint connection — they are clearly marked as such."
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {demoEvents.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </Reveal>
      </section>
    </>
  );
}
