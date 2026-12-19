import { Users, UserCheck, AlertTriangle, TrendingUp } from "lucide-react";
import { learners } from "../data/learnersData";

function LearnerStats() {
  const totalLearners = learners.length;

  const activeLearners = learners.filter(
    (learner) => learner.status === "Active",
  ).length;

  const atRiskLearners = learners.filter(
    (learner) => learner.status === "At Risk",
  ).length;

  const totalProgress = learners.reduce(
    (total, learner) => total + learner.learningProgress,
    0,
  );

  const averageProgress =
    totalLearners > 0 ? (totalProgress / totalLearners).toFixed(1) : "0.0";

  const stats = [
    {
      title: "Total Learners",
      value: totalLearners,
      description: "Registered learners",
      icon: Users,
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: "Active Learners",
      value: activeLearners,
      description: "Currently learning",
      icon: UserCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "At Risk",
      value: atRiskLearners,
      description: "Need attention",
      icon: AlertTriangle,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Average Progress",
      value: `${averageProgress}%`,
      description: "Across all learners",
      icon: TrendingUp,
      color: "bg-blue-50 text-blue-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                  {stat.value}
                </h2>
              </div>

              <div className={`rounded-xl p-3 ${stat.color}`}>
                <Icon size={22} />
              </div>
            </div>

            <p className="mt-5 text-sm text-slate-400">{stat.description}</p>
          </div>
        );
      })}
    </div>
  );
}

export default LearnerStats;
