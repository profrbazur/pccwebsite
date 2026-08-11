import { NavLink } from "react-router-dom";
import { primaryNav } from "@/content/navigation";
import { NavDropdown } from "./NavDropdown";

/**
 * Desktop navigation. Hidden below lg (1024px) — at md (768px) the full
 * primary nav + Portal button doesn't fit without wrapping/overflowing, so
 * MobileNavigation covers everything below lg, not just small phones.
 */
export function Navigation() {
  return (
    <nav aria-label="Primary" className="hidden items-center lg:flex">
      {primaryNav.map((item) =>
        item.children ? (
          <NavDropdown key={item.href} item={item} />
        ) : (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === "/"}
            className={({ isActive }) =>
              `px-3 py-2 text-sm font-medium transition-colors hover:text-pcc-green-700 ${
                isActive ? "text-pcc-green-800" : "text-pcc-green-950"
              }`
            }
          >
            {item.label}
          </NavLink>
        )
      )}
    </nav>
  );
}
