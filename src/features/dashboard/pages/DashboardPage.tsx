import LearningActivityChart from "./components/LearningActivityChart";
import SkillsDistributionChart from "./components/SkillsDistributionChart";
import RecentActivity from "./components/RecentActivity";
import UpcomingSessions from "./components/UpcomingSessions";

import {
  Users,
  BookOpenCheck,
  Target,
  Award,
  TrendingUp,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  change: string;
  description: string;
  icon: LucideIcon;
};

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

const dashboardStats: StatCardProps[] = [
  {
    title: "Total Learners",
    value: "248",
    change: "+12.5%",
    description: "vs. last month",
    icon: Users,
  },
  {
    title: "Active Learning Paths",
    value: "36",
    change: "+8.2%",
    description: "vs. last month",
    icon: BookOpenCheck,
  },
  {
    title: "Completion Rate",
    value: "78.5%",
    change: "+5.4%",
    description: "vs. last month",
    icon: Target,
  },
  {
    title: "Avg. Assessment Score",
    value: "86.2%",
    change: "+3.8%",
    description: "vs. last month",
    icon: Award,
  },
];

function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Dashboard heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Executive Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor engineering development, learning progress and performance.
          </p>
        </div>

        <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50">
          Last 30 days
        </button>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Analytics section */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <LearningActivityChart />
        </div>

        <div className="xl:col-span-2">
          <SkillsDistributionChart />
        </div>
      </div>

      {/* Recent Activity */}
      <RecentActivity />

      {/* Upcoming Sessions */}
      <UpcomingSessions />
    </div>
  );
}

export default DashboardPage;
