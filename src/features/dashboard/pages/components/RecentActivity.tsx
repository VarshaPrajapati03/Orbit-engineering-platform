import { CheckCircle2, Clock3, FileCheck2 } from "lucide-react";

type Activity = {
  id: number;
  name: string;
  initials: string;
  activity: string;
  detail: string;
  time: string;
  status: "Completed" | "In Progress" | "Submitted";
  color: string;
};

const activities: Activity[] = [
  {
    id: 1,
    name: "Alex Morgan",
    initials: "AM",
    activity: "Completed a learning path",
    detail: "Advanced React Development",
    time: "10 minutes ago",
    status: "Completed",
    color: "bg-violet-100 text-violet-700",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    initials: "SJ",
    activity: "Submitted an assessment",
    detail: "JavaScript Fundamentals",
    time: "35 minutes ago",
    status: "Submitted",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 3,
    name: "David Wilson",
    initials: "DW",
    activity: "Started a learning path",
    detail: "Node.js Backend Development",
    time: "1 hour ago",
    status: "In Progress",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    id: 4,
    name: "Emily Davis",
    initials: "ED",
    activity: "Completed an assessment",
    detail: "SQL & Database Management",
    time: "2 hours ago",
    status: "Completed",
    color: "bg-amber-100 text-amber-700",
  },
];

function getStatusIcon(status: Activity["status"]) {
  switch (status) {
    case "Completed":
      return <CheckCircle2 size={14} />;

    case "Submitted":
      return <FileCheck2 size={14} />;

    case "In Progress":
      return <Clock3 size={14} />;
  }
}

function RecentActivity() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Latest learner updates across the platform
          </p>
        </div>

        <button className="text-sm font-semibold text-violet-600 hover:text-violet-700">
          View all
        </button>
      </div>

      <div className="divide-y divide-slate-100">
        {activities.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${item.color}`}
              >
                {item.initials}
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-800">
                  {item.name}
                </p>

                <p className="mt-0.5 text-sm text-slate-500">{item.activity}</p>

                <p className="mt-0.5 text-xs text-slate-400">{item.detail}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              <span className="text-xs text-slate-400">{item.time}</span>

              <span className="flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                {getStatusIcon(item.status)}
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivity;
