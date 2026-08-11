import { useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import type { NavItem } from "@/content/navigation";

export function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function openNow() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  }

  function closeSoon() {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  }

  return (
    <div
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onFocus={openNow}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <NavLink
        to={item.href}
        end={item.href === "/"}
        aria-expanded={open}
        className={({ isActive }) =>
          `flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors duration-200 ease-standard hover:text-pcc-green-700 ${
            isActive ? "text-pcc-green-800" : "text-pcc-green-950"
          }`
        }
      >
        {item.label}
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className={`h-3 w-3 transition-transform duration-200 ease-standard ${open ? "-rotate-180" : "rotate-0"}`}
        >
          <path
            d="M2.5 4.5 6 8l3.5-3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </NavLink>

      {item.children && (
        <ul
          {...(!open ? { inert: "" } : {})}
          onClick={() => setOpen(false)}
          className={`absolute left-0 top-full z-40 min-w-56 origin-top rounded-lg border border-pcc-green-100 bg-white py-2 shadow-lg transition-all duration-220 ease-standard ${
            open
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-1 scale-95 opacity-0"
          }`}
        >
          {item.children.map((child) => (
            <li key={child.href}>
              <NavLink
                to={child.href}
                end={child.href === "/about" || child.href === "/news"}
                className={({ isActive }) =>
                  `block px-4 py-2 text-sm transition-colors duration-200 ease-standard hover:bg-pcc-green-50 hover:text-pcc-green-800 ${
                    isActive
                      ? "font-semibold text-pcc-green-800"
                      : "text-pcc-green-950"
                  }`
                }
              >
                {child.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
