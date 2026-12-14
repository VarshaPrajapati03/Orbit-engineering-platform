import { Routes, Route } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";

import DashboardPage from "../features/dashboard/pages/DashboardPage";
import LearnersPage from "../features/learners/pages/LearnersPage";
import AssessmentsPage from "../features/assessments/pages/AssessmentPage";
import AIAssistantPage from "../features/ai-assistant/pages/AIAssistantPage";

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/learners" element={<LearnersPage />} />
        <Route path="/assessments" element={<AssessmentsPage />} />
        <Route path="/ai-assistant" element={<AIAssistantPage />} />
      </Route>
    </Routes>
  );
}
