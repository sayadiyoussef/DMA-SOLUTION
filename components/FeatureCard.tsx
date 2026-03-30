import { LucideIcon } from "lucide-react";

export function FeatureCard({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
}) {
  return (
    <div className="card p-6">
      <div className="flex items-start gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-soft">
          <Icon className="h-5 w-5 text-slate-900" />
        </div>
        <div>
          <div className="text-base font-semibold">{title}</div>
          <p className="mt-1 text-sm text-slate-600">{description}</p>
        </div>
      </div>
    </div>
  );
}
