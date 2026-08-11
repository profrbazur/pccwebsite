import { Link } from "react-router-dom";
import { Seo } from "@/components/ui/Seo";
import { LoginForm } from "@/components/auth/LoginForm";
import { MicrosoftSignInButton } from "@/components/auth/MicrosoftSignInButton";
import { FadeImage } from "@/components/ui/FadeImage";
import pccSeal from "@/assets/images/pcc-seal.jpg";
import campusPhoto from "@/assets/images/pcc-campus.jpg";
import { institution } from "@/content/institution";

export function LoginPage() {
  return (
    <>
      <Seo
        title="Portal Sign In"
        description="Sign in to the Polangui Community College Portal."
        path="/login"
      />
      <div className="grid min-h-[calc(100vh-4rem)] grid-cols-1 animate-page-fade motion-reduce:animate-none lg:grid-cols-2">
        <div className="relative hidden lg:block">
          <FadeImage
            src={campusPhoto}
            alt="Polangui Community College campus"
            className="h-full w-full object-cover"
            width={1600}
            height={900}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pcc-green-950/90 via-pcc-green-950/40 to-pcc-green-950/10" />
          <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
            <p className="text-sm font-semibold uppercase tracking-wide text-pcc-gold-400">
              {institution.name}
            </p>
            <p className="mt-2 max-w-md text-lg leading-relaxed">
              {institution.tagline}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center bg-pcc-green-50/40 px-4 py-16 sm:px-6 lg:px-12">
          <div className="w-full max-w-md">
            <div className="flex items-center gap-3">
              <img
                src={pccSeal}
                alt={`${institution.name} official seal`}
                className="h-12 w-12 rounded-full"
                width={48}
                height={48}
              />
              <div>
                <h1 className="text-xl font-semibold text-pcc-green-950">
                  Polangui Community College Portal
                </h1>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-pcc-green-900/75">
              Students, faculty, and personnel may access institutional
              digital services through their PCC account.
            </p>

            <div className="mt-8">
              <MicrosoftSignInButton />
            </div>

            <div className="my-8 flex items-center gap-4">
              <span className="h-px flex-1 bg-pcc-green-200" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-wide text-pcc-green-900/50">
                or use your PCC account
              </span>
              <span className="h-px flex-1 bg-pcc-green-200" aria-hidden="true" />
            </div>

            <LoginForm />

            <p className="mt-8 text-center text-xs text-pcc-green-900/60">
              <Link to="/" className="font-medium text-pcc-green-700 hover:underline">
                Back to the PCC website
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
