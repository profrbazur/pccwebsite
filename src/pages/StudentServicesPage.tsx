import { Seo } from "@/components/ui/Seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const services = [
  {
    title: "Guidance and Mentoring",
    description: "Student services, guidance, and mentoring programs supporting students throughout their academic journey.",
  },
  {
    title: "Student Welfare",
    description: "Community support programs that deepen student access and welfare across the college.",
  },
  {
    title: "Scholarships & Financial Assistance",
    description: "Scholarship and financial aid opportunities that broaden access to higher education.",
  },
  {
    title: "Health and Well-Being",
    description: "Mental health awareness and student well-being initiatives.",
  },
  {
    title: "Academic Support",
    description: "Support structures that help students succeed in outcome-oriented, industry-aligned curricula.",
  },
  {
    title: "Campus Services",
    description: "Campus facilities and services designed for an inclusive, accessible learning experience.",
  },
];

export function StudentServicesPage() {
  return (
    <>
      <Seo
        title="Student Services"
        description="Student support services at Polangui Community College, from guidance and mentoring to scholarships and wellness."
        path="/student-services"
      />
      <PageHero
        eyebrow="Student Services"
        title="Supporting Every Student"
        breadcrumbs={[{ label: "Student Services" }]}
        description="In line with PCC's commitment to broaden student access and welfare, the college provides a range of support services for its students."
      />

      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading eyebrow="What We Offer" title="Student support at PCC" />
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="rounded-xl border border-pcc-green-100 bg-white p-6 shadow-sm">
                <h3 className="text-base font-semibold text-pcc-green-950">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pcc-green-900/75">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
