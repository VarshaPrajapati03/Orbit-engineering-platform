export type LearnerStatus = "Active" | "At Risk" | "Completed";

export type Learner = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  department: string;
  role: string;
  status: LearnerStatus;
  learningProgress: number;
  completedCourses: number;
  totalCourses: number;
  averageScore: number;
  joinedDate: string;
};
