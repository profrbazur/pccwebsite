export function LoadingState({ label = "Loading…" }: { label?: string }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-16 text-center">
      <span
        aria-hidden="true"
        className="h-8 w-8 animate-spin rounded-full border-2 border-pcc-green-200 border-t-pcc-green-700"
      />
      <p className="text-sm text-pcc-green-900/70">{label}</p>
    </div>
  );
}
