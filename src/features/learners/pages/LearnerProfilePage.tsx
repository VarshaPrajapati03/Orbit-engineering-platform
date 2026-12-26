import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Mail, CalendarDays, Briefcase } from "lucide-react";
import { learners } from "../data/learnersData";

function LearnerProfilePage() {
  const { learnerId } = useParams();

  const learner = learners.find((item) => item.id === learnerId);

  if (!learner) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <h2 className="text-xl font-semibold text-gray-900">
          Learner not found
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          The learner you're looking for doesn't exist.
        </p>
        <Link
          to="/learners"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          <ArrowLeft size={16} />
          Back to Learners
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/learners"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-600"
      >
        <ArrowLeft size={16} />
        Back to Learners
      </Link>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-2xl font-semibold text-indigo-700">
            {learner.avatar}
          </div>

          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{learner.name}</h1>
            <p className="mt-1 text-gray-500">{learner.role}</p>

            <span className="mt-3 inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
              {learner.status}
            </span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 border-t border-gray-100 pt-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex items-center gap-3">
            <Mail size={18} className="text-gray-400" />
            <div>
              <p className="text-xs text-gray-400">Email</p>
              <p className="text-sm font-medium text-gray-700">
                {learner.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Briefcase size={18} className="text-gray-400" />
            <div>
              <p className="text-xs text-gray-400">Department</p>
              <p className="text-sm font-medium text-gray-700">
                {learner.department}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <CalendarDays size={18} className="text-gray-400" />
            <div>
              <p className="text-xs text-gray-400">Joined Date</p>
              <p className="text-sm font-medium text-gray-700">
                {learner.joinedDate}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LearnerProfilePage;
