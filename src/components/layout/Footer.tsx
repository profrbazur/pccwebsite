import { Link } from "react-router-dom";
import pccSeal from "@/assets/images/pcc-seal.jpg";
import { institution } from "@/content/institution";
import { footerNav } from "@/content/navigation";

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-pcc-green-200">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              to={item.href}
              className="text-sm text-pcc-green-100 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-pcc-green-950 text-pcc-green-100">
      <div className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={pccSeal}
                alt={`${institution.name} official seal`}
                className="h-12 w-12 rounded-full"
                width={48}
                height={48}
              />
              <span className="font-serif text-lg font-semibold text-white">
                {institution.name}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-pcc-green-200">
              {institution.campusAddress}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-pcc-green-200">
              Est. {institution.founded} · First Local Community College in
              Southeastern Philippines
            </p>
          </div>

          <FooterColumn title="Explore" items={footerNav.explore} />
          <FooterColumn title="Resources" items={footerNav.resources} />
          <FooterColumn title="Digital Services" items={footerNav.digitalServices} />
        </div>

        <div className="mt-10 border-t border-pcc-green-800 pt-6 text-xs text-pcc-green-300">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {institution.name}. All rights reserved.
            </p>
            <p>
              A digitizing institution of the Local Government Unit of
              Polangui, Albay.
            </p>
          </div>
          <p className="mt-3 text-center text-pcc-green-300/60">
            Powered by TechRISE Manila, Philippines
          </p>
        </div>
      </div>
    </footer>
  );
}
