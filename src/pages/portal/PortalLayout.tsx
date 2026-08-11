import { Suspense } from "react";
import { NavLink, Outlet } from "react-router-dom";
import pccSeal from "@/assets/images/pcc-seal.jpg";
import { useAuth } from "@/auth/AuthContext";
import { institution } from "@/content/institution";
import { RouteTransition } from "@/components/layout/RouteTransition";
import { RouteLoadingFallback } from "@/components/ui/RouteLoadingFallback";

const portalNav = [
  { label: "Dashboard", href: "/portal/dashboard" },
  { label: "Profile", href: "/portal/profile" },
];

export function PortalLayout() {
  const { identity, signOut } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-pcc-green-50/40">
      <header className="border-b border-pcc-green-100 bg-white">
        <div className="mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src={pccSeal}
              alt={`${institution.name} official seal`}
              className="h-9 w-9 rounded-full"
              width={36}
              height={36}
            />
            <span className="font-serif text-sm font-semibold text-pcc-green-950">
              PCC Portal
            </span>
          </div>

          <nav aria-label="Portal" className="hidden items-center gap-1 sm:flex">
            {portalNav.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-pcc-green-50 text-pcc-green-800"
                      : "text-pcc-green-950 hover:bg-pcc-green-50"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {identity && (
              <span className="hidden text-sm text-pcc-green-900/80 sm:inline">
                {identity.displayName}
              </span>
            )}
            <button
              type="button"
              onClick={() => void signOut()}
              className="rounded-md border border-pcc-green-200 px-3 py-1.5 text-sm font-medium text-pcc-green-900 hover:bg-pcc-green-50"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:px-8">
          <Suspense fallback={<RouteLoadingFallback />}>
            <RouteTransition>
              <Outlet />
            </RouteTransition>
          </Suspense>
        </div>
      </main>
    </div>
  );
}
