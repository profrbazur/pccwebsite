import { NavLink } from "react-router-dom";
import { primaryNav } from "@/content/navigation";
import { PortalNavButton } from "./PortalNavButton";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  return (
    <div
      id="mobile-navigation"
      aria-hidden={!open}
      {...(!open ? { inert: "" } : {})}
      className={`absolute inset-x-0 top-full z-30 max-h-[calc(100vh-4rem)] origin-top overflow-y-auto border-t border-pcc-green-100 bg-white shadow-lg transition-all duration-220 ease-standard lg:hidden ${
        open
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0"
      }`}
    >
      <nav aria-label="Primary" className="flex flex-col px-4 py-4">
        {primaryNav.map((item) => (
          <div key={item.href} className="border-b border-pcc-green-50 py-1 last:border-none">
            <NavLink
              to={item.href}
              end={item.href === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `block rounded-md px-2 py-2.5 text-base font-medium ${
                  isActive
                    ? "text-pcc-green-800"
                    : "text-pcc-green-950 hover:bg-pcc-green-50"
                }`
              }
            >
              {item.label}
            </NavLink>
            {item.children && (
              <div className="ml-3 flex flex-col border-l border-pcc-green-100 pl-3">
                {item.children.map((child) => (
                  <NavLink
                    key={child.href}
                    to={child.href}
                    end={child.href === "/about" || child.href === "/news"}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `rounded-md px-2 py-2 text-sm ${
                        isActive
                          ? "font-semibold text-pcc-green-800"
                          : "text-pcc-green-800/80 hover:bg-pcc-green-50"
                      }`
                    }
                  >
                    {child.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}

        <div className="mt-4">
          <PortalNavButton className="w-full justify-center" onClick={onClose} />
        </div>
      </nav>
    </div>
  );
}
