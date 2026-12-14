import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const skillsData = [
  { name: "React", value: 32, color: "#635BFF" },
  { name: "JavaScript", value: 26, color: "#8B5CF6" },
  { name: "Python", value: 18, color: "#A78BFA" },
  { name: "Node.js", value: 14, color: "#C4B5FD" },
  { name: "SQL", value: 10, color: "#DDD6FE" },
];

function SkillsDistributionChart() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Heading */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Skills Distribution
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Technical skills across learners
        </p>
      </div>

      {/* Donut chart */}
      <div className="relative h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={skillsData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={95}
              paddingAngle={4}
              stroke="none"
            >
              {skillsData.map((skill) => (
                <Cell key={skill.name} fill={skill.color} />
              ))}
            </Pie>

            <Tooltip
              formatter={(value, name) => [`${value}%`, name]}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-slate-900">100%</span>
          <span className="text-xs text-slate-500">Skill coverage</span>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 space-y-3">
        {skillsData.map((skill) => (
          <div key={skill.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: skill.color }}
              />
              <span className="text-sm text-slate-600">{skill.name}</span>
            </div>

            <span className="text-sm font-semibold text-slate-800">
              {skill.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillsDistributionChart;
