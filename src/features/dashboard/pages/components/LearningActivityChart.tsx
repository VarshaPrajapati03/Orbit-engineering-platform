import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const learningActivityData = [
  { day: "Mon", currentWeek: 32, previousWeek: 25 },
  { day: "Tue", currentWeek: 45, previousWeek: 35 },
  { day: "Wed", currentWeek: 38, previousWeek: 30 },
  { day: "Thu", currentWeek: 55, previousWeek: 42 },
  { day: "Fri", currentWeek: 48, previousWeek: 39 },
  { day: "Sat", currentWeek: 65, previousWeek: 45 },
  { day: "Sun", currentWeek: 58, previousWeek: 40 },
];

function LearningActivityChart() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Chart heading */}
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Learning Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Weekly learning hours across all learners
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-violet-600" />
            This week
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            Last week
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={learningActivityData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="currentWeekGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#635BFF" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#635BFF" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E2E8F0"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
              tickFormatter={(value) => `${value}h`}
            />

            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 12px rgba(0,0,0,0.96)",
              }}
              formatter={(value, name) => [
                `${value} hours`,
                name === "currentWeek" ? "This week" : "Last week",
              ]}
            />

            <Area
              type="monotone"
              dataKey="previousWeek"
              stroke="#CBD5E1"
              strokeWidth={2}
              fill="transparent"
            />

            <Area
              type="monotone"
              dataKey="currentWeek"
              stroke="#635BFF"
              strokeWidth={3}
              fill="url(#currentWeekGradient)"
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default LearningActivityChart;
