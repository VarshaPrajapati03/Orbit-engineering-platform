import { useState } from "react";
import { learners } from "../data/learnersData";
import { Search, MoreHorizontal } from "lucide-react";
import { Link } from "react-router-dom";

function LearnerDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // creating the filtered learner list

  const filteredLearners = learners.filter((learner) => {
    const query = searchQuery.toLowerCase().trim();

    const matchesSearch =
      learner.name.toLowerCase().includes(query) ||
      learner.email.toLowerCase().includes(query) ||
      learner.department.toLowerCase().includes(query);

    const matchesDepartment =
      departmentFilter === "All" || learner.department === departmentFilter;

    const matchesStatus =
      statusFilter === "All" || learner.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  //   Adding "Clear filters" functionality
  const clearFilters = () => {
    setSearchQuery("");
    setDepartmentFilter("All");
    setStatusFilter("All");
  };

  // Creating department options dynamically
  const departments = [
    "All",
    ...Array.from(
      new Set(learners.map((learner) => learner.department)),
    ).sort(),
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Learner Directory
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            View and manage all registered learners.
          </p>
        </div>
        {/* Search */}
        <div className="relative w-full sm:w-56">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search learners..."
            className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </div>
        {/* Department Filter */}
        <select
          value={departmentFilter}
          onChange={(event) => setDepartmentFilter(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-violet-400"
        >
          {departments.map((department) => (
            <option key={department} value={department}>
              {department === "All" ? "All Departments" : department}
            </option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-violet-400"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="At Risk">At Risk</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
      {/* Adding Clear Filters button */}
      <button
        type="button"
        onClick={clearFilters}
        className="whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-medium text-violet-600 transition hover:bg-violet-50"
      >
        Clear filters
      </button>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead className="bg-slate-50">
            <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-6 py-4">Learner</th>
              <th className="px-6 py-4">Department</th>
              <th className="px-6 py-4">Learning Progress</th>
              <th className="px-6 py-4">Avg. Score</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {filteredLearners.length > 0 ? (
              filteredLearners.map((learner) => (
                <tr key={learner.id} className="transition hover:bg-slate-50">
                  {/* Learner */}
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-violet-700">
                        {learner.avatar}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          <Link
                            to={`/learners/${learner.id}`}
                            className="font-medium text-gray-900 hover:text-indigo-600 hover:underline"
                          >
                            {learner.name}
                          </Link>
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {learner.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Department */}
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                    {learner.department}
                  </td>

                  {/* Progress */}
                  <td className="min-w-[180px] px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-violet-600"
                          style={{
                            width: `${learner.learningProgress}%`,
                          }}
                        />
                      </div>

                      <span className="text-xs font-semibold text-slate-600">
                        {learner.learningProgress}%
                      </span>
                    </div>
                  </td>

                  {/* Score */}
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-700">
                    {learner.averageScore}%
                  </td>

                  {/* Status */}
                  <td className="whitespace-nowrap px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        learner.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : learner.status === "At Risk"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {learner.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      aria-label={`More actions for ${learner.name}`}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      <MoreHorizontal size={19} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center">
                    <Search size={28} className="text-slate-300" />

                    <h3 className="mt-3 text-sm font-semibold text-slate-800">
                      No learners found
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Try adjusting your search on filters.
                    </p>

                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-4 text-sm font-semibold text-violet-600 hover:text-violet-700"
                    >
                      Clear all filters
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-100 px-6 py-4">
        <p className="text-sm text-slate-500">
          Showing {filteredLearners.length} of {learners.length} learners
        </p>
      </div>
    </div>
  );
}

export default LearnerDirectory;
