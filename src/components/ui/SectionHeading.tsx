interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left";

  return (
    <div className={`flex max-w-2xl flex-col ${alignment}`}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-wide text-pcc-green-600">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-2xl font-semibold text-pcc-green-950 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-pcc-green-900/80">
          {description}
        </p>
      )}
    </div>
  );
}
