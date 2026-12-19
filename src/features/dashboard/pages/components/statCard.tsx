import { TrendingUp } from "lucide-react";
import type { StatCardData } from "../../types/dashboard.types";

type StatCardProps = StatCardData;

function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </h2>
        </div>

        <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
          <Icon size={22} />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2">
        <span className="flex items-center gap-1 text-sm font-semibold text-emerald-600">
          <TrendingUp size={15} />
          {change}
        </span>

        <span className="text-sm text-slate-400">{description}</span>
      </div>
    </div>
  );
}

export default StatCard;
