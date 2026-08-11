import { Link } from "react-router-dom";
import { Seo } from "@/components/ui/Seo";
import { Hero } from "@/components/ui/Hero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RecognitionCard } from "@/components/ui/RecognitionCard";
import { GoalCard } from "@/components/ui/GoalCard";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { NewsCard } from "@/components/ui/NewsCard";
import { Reveal } from "@/components/ui/Reveal";
import { AwardIcon, BookOpenIcon, BuildingIcon, ShieldCheckIcon } from "@/components/ui/icons";
import { institution } from "@/content/institution";
import { developmentalGoals } from "@/content/goals";
import { academicPrograms } from "@/content/programs";
import { demoNews } from "@/content/news";

export function HomePage() {
  return (
    <>
      <Seo
        title="Home"
        description={institution.tagline}
        path="/"
      />
      <Hero />

      {/* Institutional Credibility */}
      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Institutional Credibility"
            title="A recognized, accessible higher education institution"
          />
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <RecognitionCard
              icon={<BuildingIcon />}
              title={`Established ${institution.founded}`}
              detail={`Opened ${institution.opened} as the first Local Community College in Southeastern Philippines.`}
            />
            <RecognitionCard
              icon={<ShieldCheckIcon />}
              title="CHED Institutional Recognition"
              detail={institution.recognition.chedRecognitionLabel}
            />
            <RecognitionCard
              icon={<AwardIcon />}
              title="Free Higher Education Grantee"
              detail={`${institution.recognition.freeHigherEducationAct} — ${institution.recognition.freeHigherEducationActLabel}`}
            />
            <RecognitionCard
              icon={<BookOpenIcon />}
              title="COPC-Compliant Programs"
              detail={institution.recognition.copcCompliance}
            />
          </div>
        </Reveal>
      </section>

      {/* About PCC */}
      <section className="bg-pcc-green-50/60">
        <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <SectionHeading eyebrow="About PCC" title="Local government-supported, community-rooted" />
            <div className="lg:col-span-2">
              <p className="text-base leading-relaxed text-pcc-green-900/85">
                {institution.positioning} Polangui Community College is
                dedicated to providing high-quality, accessible, and
                industry-aligned tertiary education designed to transform
                learners into globally competitive professionals.
              </p>
              <Link
                to="/about"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-pcc-green-700 hover:underline"
              >
                Learn more about PCC
                <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
                  <path d="M7.5 4.5 13 10l-5.5 5.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Academic Programs" title="Four-year degree programs across four disciplines" />
            <Link to="/academics" className="text-sm font-semibold text-pcc-green-700 hover:underline">
              View all programs
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {academicPrograms.slice(0, 4).map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* Mission / Vision */}
      <section className="bg-pcc-green-900 text-white">
        <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-pcc-gold-400">Mission</p>
              <p className="mt-4 text-lg leading-relaxed text-pcc-green-50">
                &ldquo;{institution.mission}&rdquo;
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-pcc-gold-400">Vision</p>
              <p className="mt-4 text-lg leading-relaxed text-pcc-green-50">
                &ldquo;{institution.vision}&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Developmental Goals */}
      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Institutional Direction"
            title="Six developmental goals guiding PCC forward"
            align="center"
          />
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {developmentalGoals.map((goal) => (
              <GoalCard key={goal.number} goal={goal} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* Admissions CTA */}
      <section className="bg-pcc-gold-500">
        <div className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-pcc-green-950">
                Ready to start your journey at PCC?
              </h2>
              <p className="mt-2 max-w-xl text-pcc-green-950/80">
                Explore admissions information for freshmen and transferees.
              </p>
            </div>
            <Link
              to="/admissions"
              className="inline-flex flex-none items-center justify-center rounded-md bg-pcc-green-950 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 ease-standard hover:bg-pcc-green-900 active:scale-[0.98]"
            >
              Explore Admissions
            </Link>
          </Reveal>
        </div>
      </section>

      {/* News & Announcements */}
      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="News & Announcements" title="What's happening at PCC" />
            <Link to="/news" className="text-sm font-semibold text-pcc-green-700 hover:underline">
              View all news
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {demoNews.map((article) => (
              <NewsCard key={article.slug} article={article} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* Research & Extension + Student Services */}
      <section className="bg-pcc-green-50/60">
        <div className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-pcc-green-100 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-pcc-green-950">Research & Extension</h3>
              <p className="mt-3 text-sm leading-relaxed text-pcc-green-900/80">
                PCC promotes local and regional research, community-based
                participatory research, and partnerships with the LGU, NGOs,
                and industry to drive community transformation.
              </p>
              <Link to="/research-extension" className="mt-4 inline-block text-sm font-semibold text-pcc-green-700 hover:underline">
                Explore Research & Extension
              </Link>
            </div>
            <div className="rounded-xl border border-pcc-green-100 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-pcc-green-950">Student Services</h3>
              <p className="mt-3 text-sm leading-relaxed text-pcc-green-900/80">
                From guidance and mentoring to scholarships and wellness
                support, PCC is committed to broadening student access and
                welfare at every stage.
              </p>
              <Link to="/student-services" className="mt-4 inline-block text-sm font-semibold text-pcc-green-700 hover:underline">
                Explore Student Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* History Preview */}
      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Since 1968" title="A legacy of accessible community education" />
            <p className="mt-4 text-base leading-relaxed text-pcc-green-900/85">
              PCC was conceptualized in 1968 by Dr. Pedro T. Orata, the Father
              of Barrio High Schools and Community Colleges, and officially
              established under Municipal Council Resolution No. 27, s. 1968.
              It opened for its first academic year in {institution.opened}.
            </p>
            <Link to="/about/history" className="mt-4 inline-block text-sm font-semibold text-pcc-green-700 hover:underline">
              Read the full history
            </Link>
          </div>
          <div className="rounded-xl border border-pcc-green-100 bg-pcc-green-950 p-8 text-white">
            <p className="text-sm font-semibold uppercase tracking-wide text-pcc-gold-400">
              Campus & Community
            </p>
            <p className="mt-3 text-base leading-relaxed text-pcc-green-100">
              Located in {institution.campusAddress}, PCC serves the
              Polangui community and the wider {institution.province}
              province under the governance of the Local Government Unit of
              Polangui.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Portal CTA */}
      <section className="bg-pcc-green-950">
        <div className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">
                Students, faculty, and personnel
              </h2>
              <p className="mt-2 max-w-xl text-pcc-green-100">
                Access institutional digital services through the PCC Portal.
              </p>
            </div>
            <Link
              to="/login"
              className="inline-flex flex-none items-center justify-center rounded-md bg-pcc-gold-500 px-6 py-3 text-sm font-semibold text-pcc-green-950 transition-colors duration-200 ease-standard hover:bg-pcc-gold-400 active:scale-[0.98]"
            >
              Access PCC Portal
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
