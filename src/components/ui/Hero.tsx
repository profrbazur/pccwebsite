import { Link } from "react-router-dom";
import campusPhoto from "@/assets/images/pcc-campus.jpg";
import { institution } from "@/content/institution";
import { FadeImage } from "@/components/ui/FadeImage";

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-pcc-green-950">
      <div className="mx-auto grid max-w-content grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-pcc-gold-400">
            Established {institution.founded} · Alnay, Polangui, Albay
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl">
            {institution.heroHeadline}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-pcc-green-100">
            {institution.tagline}. The first Local Community College in
            Southeastern Philippines, delivering accessible higher education
            in service of Polangui and the wider Albay community.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/admissions"
              className="inline-flex items-center justify-center rounded-md bg-pcc-gold-500 px-6 py-3 text-sm font-semibold text-pcc-green-950 shadow-sm transition-colors duration-200 ease-standard hover:bg-pcc-gold-400 active:scale-[0.98]"
            >
              Explore Admissions
            </Link>
            <Link
              to="/academics"
              className="inline-flex items-center justify-center rounded-md border border-pcc-green-700 bg-pcc-green-900 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 ease-standard hover:bg-pcc-green-800 active:scale-[0.98]"
            >
              View Academic Programs
            </Link>
          </div>
        </div>

        <div className="relative">
          <FadeImage
            src={campusPhoto}
            alt="Polangui Community College campus building in Alnay, Polangui, Albay"
            className="aspect-video w-full rounded-2xl object-cover shadow-2xl"
            width={1600}
            height={900}
          />
        </div>
      </div>
    </div>
  );
}
