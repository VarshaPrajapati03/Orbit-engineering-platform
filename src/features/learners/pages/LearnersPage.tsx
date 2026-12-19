import LearnerStats from "../components/LearnerStats";
import LearnerDirectory from "../components/LearnerDirectory";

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

      {/* Learner Directory */}
      <LearnerDirectory />
    </div>
  );
}

export default LearnersPage;
