import type { LearnerCourse } from "../types/learner-course.types";

type EnrolledCoursesProps = {
  courses: LearnerCourse[];
};

function EnrolledCourses({ courses }: EnrolledCoursesProps) {
  const statusStyles = {
    Completed: "bg-green-50 text-green-700",
    "In Progress": "bg-blue-50 text-blue-700",
    "Not Started": "bg-gray-100 text-gray-600",
  };

  if (courses.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <p className="font-medium text-gray-700">No courses assigned</p>
        <p className="mt-1 text-sm text-gray-500">
          Courses assigned to this learner will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 p-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Enrolled Courses
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Track course completion and learning progress.
        </p>
      </div>

      <div className="divide-y divide-gray-100">
        {courses.map((course) => (
          <div
            key={course.id}
            className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
          >
            <div className="flex-1">
              <h3 className="font-medium text-gray-900">{course.title}</h3>
              <p className="mt-1 text-sm text-gray-500">
                {course.category} · {course.duration}
              </p>

              <div className="mt-3 flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-indigo-600"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>

                <span className="w-10 text-right text-xs font-medium text-gray-600">
                  {course.progress}%
                </span>
              </div>
            </div>

            <span
              className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${statusStyles[course.status]}`}
            >
              {course.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EnrolledCourses;
