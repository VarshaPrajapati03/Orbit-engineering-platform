export type LearnerCourseStatus = "Completed" | "In Progress" | "Not Started";

export type LearnerCourse = {
  id: string;
  learnerId: string;
  title: string;
  category: string;
  progress: number;
  status: LearnerCourseStatus;
  duration: string;
};
