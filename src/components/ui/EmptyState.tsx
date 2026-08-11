import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  message: string;
  action?: ReactNode;
}

export function EmptyState({ title, message, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-pcc-green-200 bg-pcc-green-50/50 px-6 py-12 text-center">
      <h3 className="text-base font-semibold text-pcc-green-950">{title}</h3>
      <p className="max-w-md text-sm text-pcc-green-900/70">{message}</p>
      {action}
    </div>
  );
}
