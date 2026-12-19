import LearnerStats from "../components/LearnerStats";

function LearnersPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Learner Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage learners, monitor learning progress, and track performance.
          </p>
        </div>

        <button className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700">
          + Add Learner
        </button>
      </div>

      {/* Learner Statistics */}
      <LearnerStats />

      {/* Learner Directory - Coming Next */}
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <h2 className="text-lg font-semibold text-slate-800">
          Learner Directory
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          The learner directory, search, and filters will be implemented next.
        </p>
      </div>
    </div>
  );
}

export default LearnersPage;
