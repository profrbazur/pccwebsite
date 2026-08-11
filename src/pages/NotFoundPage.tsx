import { Link } from "react-router-dom";
import { Seo } from "@/components/ui/Seo";

export function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="The page you're looking for doesn't exist."
        path="/404"
      />
      <div className="mx-auto flex max-w-content flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-pcc-green-600">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-pcc-green-950 sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 max-w-md text-base text-pcc-green-900/75">
          The page you're looking for may have moved or no longer exists.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center rounded-md bg-pcc-green-800 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 ease-standard hover:bg-pcc-green-700 active:scale-[0.98]"
        >
          Back to Home
        </Link>
      </div>
    </>
  );
}
