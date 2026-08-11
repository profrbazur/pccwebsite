import { Link } from "react-router-dom";

interface PortalNavButtonProps {
  className?: string;
  onClick?: () => void;
}

/** The "Portal" nav item — deliberately visually distinct so it reads as the
 * gateway into PCC's digital services, not just another marketing page. */
export function PortalNavButton({ className = "", onClick }: PortalNavButtonProps) {
  return (
    <Link
      to="/login"
      onClick={onClick}
      className={`group inline-flex items-center gap-2 rounded-full bg-pcc-gold-500 px-5 py-2.5 text-sm font-semibold text-pcc-green-950 shadow-sm transition-colors duration-200 ease-standard hover:bg-pcc-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pcc-green-800 active:scale-[0.98] ${className}`}
    >
      Portal
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className="h-4 w-4 transition-transform duration-200 ease-standard group-hover:translate-x-0.5"
      >
        <path
          d="M7.5 4.5 13 10l-5.5 5.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
