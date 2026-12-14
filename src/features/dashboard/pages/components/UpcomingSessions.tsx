import { CalendarDays, Clock3, Users, Video, Code2 } from "lucide-react";

type Session = {
  id: number;
  title: string;
  category: string;
  date: string;
  time: string;
  facilitator: string;
  participants: number;
  type: "Live Workshop" | "Virtual Session";
};

const upcomingSessions: Session[] = [
  {
    id: 1,
    title: "Advanced React Patterns",
    category: "Frontend Development",
    date: "Dec 16, 2026",
    time: "10:00 AM – 11:30 AM",
    facilitator: "Alex Morgan",
    participants: 18,
    type: "Live Workshop",
  },
  {
    id: 2,
    title: "Node.js & API Development",
    category: "Backend Development",
    date: "Dec 17, 2026",
    time: "02:00 PM – 03:30 PM",
    facilitator: "Sarah Johnson",
    participants: 24,
    type: "Virtual Session",
  },
  {
    id: 3,
    title: "SQL Performance Optimization",
    category: "Database Engineering",
    date: "Dec 19, 2026",
    time: "11:00 AM – 12:00 PM",
    facilitator: "David Wilson",
    participants: 15,
    type: "Virtual Session",
  },
];

function UpcomingSessions() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Section heading */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Upcoming Sessions
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Scheduled technical learning and development sessions
        </p>
      </div>

      {/* Session list */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {upcomingSessions.map((session) => (
          <div
            key={session.id}
            className="rounded-xl border border-slate-200 p-5 transition-all hover:border-violet-200 hover:shadow-md"
          >
            {/* Category */}
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                {session.category}
              </span>

              <Code2 size={19} className="text-violet-500" />
            </div>

            {/* Title */}
            <h3 className="text-base font-semibold text-slate-900">
              {session.title}
            </h3>

            {/* Session details */}
            <div className="mt-5 space-y-3">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <CalendarDays size={16} className="text-slate-400" />
                {session.date}
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Clock3 size={16} className="text-slate-400" />
                {session.time}
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Users size={16} className="text-slate-400" />
                {session.participants} participants
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Video size={16} className="text-slate-400" />
                {session.type}
              </div>
            </div>

            {/* Facilitator */}
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs text-slate-400">Facilitator</p>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {session.facilitator}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UpcomingSessions;
