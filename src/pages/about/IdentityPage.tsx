import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import pccSeal from "@/assets/images/pcc-seal.jpg";
import { institution } from "@/content/institution";

export function IdentityPage() {
  return (
    <>
      <Seo
        title="Identity & Seal"
        description="The meaning behind the Polangui Community College seal and its symbolism."
        path="/about/identity"
      />
      <PageHero
        eyebrow="About PCC"
        title="Identity & Seal"
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Identity & Seal" }]}
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="flex flex-col items-center lg:col-span-1">
            <img
              src={pccSeal}
              alt={`${institution.name} official seal`}
              className="h-56 w-56 rounded-full shadow-lg"
              width={960}
              height={960}
            />
            <p className="mt-4 text-center text-sm text-pcc-green-900/70">
              Official seal of {institution.name}
            </p>
          </div>

          <div className="lg:col-span-2">
            <SectionHeading
              eyebrow="Institutional Brand Symbolism"
              title="What the PCC seal represents"
            />
            <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {institution.sealSymbolism.map((item) => (
                <div key={item.title} className="rounded-xl border border-pcc-green-100 bg-white p-5 shadow-sm">
                  <dt className="font-semibold text-pcc-green-950">{item.title}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-pcc-green-900/75">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>
    </>
  );
}
