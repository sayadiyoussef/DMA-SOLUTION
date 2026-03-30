export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={"flex items-center gap-2 " + className}>
      <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-sky-500 via-indigo-500 to-emerald-500" />
      <div className="leading-tight">
        <div className="text-sm font-semibold">DMA</div>
        <div className="-mt-0.5 text-xs text-slate-500">Solutions</div>
      </div>
    </div>
  );
}
