import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { institution } from "@/content/institution";

export function ContactPage() {
  return (
    <>
      <Seo
        title="Contact"
        description="Contact information for Polangui Community College in Alnay, Polangui, Albay."
        path="/contact"
      />
      <PageHero
        eyebrow="Contact"
        title="Get in Touch"
        breadcrumbs={[{ label: "Contact" }]}
        description="We'd love to hear from prospective students, parents, partners, and the wider community."
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <SectionHeading eyebrow="Campus" title="Visit or Reach Us" />
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-pcc-green-600">
                  Campus Address
                </dt>
                <dd className="mt-1 text-sm text-pcc-green-950">{institution.campusAddress}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-pcc-green-600">
                  Contact Number
                </dt>
                <dd className="mt-1 text-sm text-pcc-green-950">
                  <a href={`tel:${institution.contactPhone}`} className="hover:underline">
                    {institution.contactPhone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-pcc-green-600">
                  Email
                </dt>
                <dd className="mt-1 text-sm text-pcc-green-950">
                  <a href={`mailto:${institution.contactEmail}`} className="hover:underline">
                    {institution.contactEmail}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex aspect-video items-center justify-center rounded-xl border border-dashed border-pcc-green-200 bg-pcc-green-50/50 text-center text-sm text-pcc-green-900/60">
              Campus map — coming soon
            </div>

            <div className="mt-6 rounded-lg border border-dashed border-pcc-green-200 bg-pcc-green-50/40 p-4">
              <span className="rounded-full bg-pcc-gold-500/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-pcc-gold-600">
                Placeholder
              </span>
              <p className="mt-2 text-sm text-pcc-green-900/70">
                A full contact directory by office/department will be added
                once supplied by PCC.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Inquiry Form" title="Send us a message" />
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
