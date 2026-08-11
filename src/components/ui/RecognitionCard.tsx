import type { ReactNode } from "react";

interface RecognitionCardProps {
  icon: ReactNode;
  title: string;
  detail: string;
}

export function RecognitionCard({ icon, title, detail }: RecognitionCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-pcc-green-100 bg-white p-5 shadow-sm">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-pcc-green-50 text-pcc-green-700">
        {icon}
      </span>
      <h3 className="text-sm font-semibold text-pcc-green-950">{title}</h3>
      <p className="text-sm leading-relaxed text-pcc-green-900/75">{detail}</p>
    </div>
  );
}
