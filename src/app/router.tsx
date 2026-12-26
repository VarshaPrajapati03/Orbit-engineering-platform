import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import AppLayout from "../components/layout/AppLayout";

// Load page components only when their routes are visited
const DashboardPage = lazy(
  () => import("../features/dashboard/pages/DashboardPage"),
);

const LearnersPage = lazy(
  () => import("../features/learners/pages/LearnersPage"),
);

const LearnerProfilePage = lazy(
  () => import("../features/learners/pages/LearnerProfilePage"),
);

const AssessmentsPage = lazy(
  () => import("../features/assessments/pages/AssessmentPage"),
);

const AIAssistantPage = lazy(
  () => import("../features/ai-assistant/pages/AIAssistantPage"),
);

export default function AppRouter() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />
        </div>
      }
    >
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/learners" element={<LearnersPage />} />
          <Route path="/learners/:learnerId" element={<LearnerProfilePage />} />
          <Route path="/assessments" element={<AssessmentsPage />} />
          <Route path="/ai-assistant" element={<AIAssistantPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
