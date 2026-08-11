import { useState } from "react";
import { Link } from "react-router-dom";
import pccSeal from "@/assets/images/pcc-seal.jpg";
import { institution } from "@/content/institution";
import { useScrolled } from "@/hooks/useScrolled";
import { Navigation } from "./Navigation";
import { MobileNavigation } from "./MobileNavigation";
import { PortalNavButton } from "./PortalNavButton";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolled();

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-all duration-220 ease-standard ${
        scrolled
          ? "border-pcc-green-200 shadow-sm"
          : "border-pcc-green-100 shadow-none"
      }`}
    >
      <div
        className={`relative mx-auto flex max-w-content items-center justify-between px-4 transition-[height] duration-220 ease-standard sm:px-6 lg:px-8 ${
          scrolled ? "h-14" : "h-16"
        }`}
      >
        <Link to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <img
            src={pccSeal}
            alt={`${institution.name} official seal`}
            className={`rounded-full transition-[height,width] duration-220 ease-standard ${
              scrolled ? "h-9 w-9" : "h-11 w-11"
            }`}
            width={44}
            height={44}
          />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-serif text-base font-semibold text-pcc-green-950">
              {institution.name}
            </span>
            <span className="text-xs text-pcc-green-700">
              Alnay, Polangui, Albay
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Navigation />
          <div className="ml-2 hidden lg:block">
            <PortalNavButton />
          </div>

          <button
            type="button"
            className="relative ml-1 inline-flex h-9 w-9 items-center justify-center rounded-md text-pcc-green-950 transition-colors duration-200 ease-standard hover:bg-pcc-green-50 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className={`absolute h-6 w-6 transition-all duration-200 ease-standard ${
                mobileOpen ? "rotate-45 opacity-0" : "rotate-0 opacity-100"
              }`}
              fill="none"
            >
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className={`absolute h-6 w-6 transition-all duration-200 ease-standard ${
                mobileOpen ? "rotate-0 opacity-100" : "-rotate-45 opacity-0"
              }`}
              fill="none"
            >
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </div>
    </header>
  );
}
