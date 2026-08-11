import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/layout/Breadcrumbs";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHero({ eyebrow, title, description, breadcrumbs }: PageHeroProps) {
  return (
    <div className="bg-pcc-green-950">
      <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow && (
          <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-pcc-gold-400">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-pcc-green-100">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
