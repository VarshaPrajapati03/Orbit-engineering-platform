import LearningActivityChart from "./components/LearningActivityChart";
import SkillsDistributionChart from "./components/SkillsDistributionChart";
import RecentActivity from "./components/RecentActivity";
import UpcomingSessions from "./components/UpcomingSessions";
import StatCard from "./components/statCard";

import { dashboardStats } from "../data/dashboardData";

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
