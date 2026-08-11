import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { institution } from "@/content/institution";

export function PrivacyPage() {
  return (
    <>
      <Seo
        title="Privacy"
        description="How Polangui Community College will handle personal data across its website and future digital portal."
        path="/privacy"
      />
      <PageHero
        eyebrow="Privacy"
        title="Privacy Notice"
        breadcrumbs={[{ label: "Privacy" }]}
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <div className="rounded-lg border border-dashed border-pcc-green-200 bg-pcc-green-50/50 p-5">
            <span className="rounded-full bg-pcc-gold-500/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-pcc-gold-600">
              Placeholder — pending PCC approval
            </span>
            <p className="mt-3 text-sm leading-relaxed text-pcc-green-900/80">
              This page is a placeholder for {institution.name}'s official
              Data Privacy Notice. The final text below must be reviewed and
              approved by PCC before publication — it has not been supplied
              by an authoritative PCC source and should not be treated as
              PCC's binding privacy policy.
            </p>
          </div>

          <div className="prose prose-sm mt-8 max-w-none text-pcc-green-900/85">
            <h2 className="text-lg font-semibold text-pcc-green-950">
              Our Commitment
            </h2>
            <p className="mt-2 leading-relaxed">
              As {institution.name} digitizes its services — from this public
              website to the future PCC Portal — it is committed to handling
              personal data in accordance with the{" "}
              <strong>Philippine Data Privacy Act of 2012 (R.A. 10173)</strong>{" "}
              and its Implementing Rules and Regulations.
            </p>

            <h2 className="mt-6 text-lg font-semibold text-pcc-green-950">
              What This Will Cover
            </h2>
            <p className="mt-2 leading-relaxed">
              PCC's future digital portal is expected to process educational
              records, student information, employee information, and
              identity information (including data obtained through
              Microsoft 365 / Microsoft Entra ID sign-in). The approved
              privacy notice will describe:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>What categories of personal data are collected</li>
              <li>The purposes for which data is processed</li>
              <li>How long data is retained</li>
              <li>Who data may be shared with, and under what conditions</li>
              <li>How individuals can exercise their rights under the Data Privacy Act</li>
              <li>How to raise a privacy concern with PCC's Data Protection Officer</li>
            </ul>

            <h2 className="mt-6 text-lg font-semibold text-pcc-green-950">
              Questions
            </h2>
            <p className="mt-2 leading-relaxed">
              Until an official policy is published, direct privacy-related
              questions to{" "}
              <a
                href={`mailto:${institution.contactEmail}`}
                className="font-medium text-pcc-green-700 underline"
              >
                {institution.contactEmail}
              </a>
              .
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
