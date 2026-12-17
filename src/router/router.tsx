import { Routes, Route, Navigate } from "react-router";
import SignUpForm from "../features/auth/components/forms/SignUpForm";
import LoginForm from "../features/auth/components/forms/LoginForm";
import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";
import Layout from "../layout/pages/Layout";
import ProjectsPage from "../features/projects/pages/ProjectsPage";
import AddNewProject from "../features/projects/pages/AddNewProject";
import ResetPassword from "../features/auth/components/forms/ResetPassword";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/projects" replace />} />

      <Route element={<GuestRoute />}>
        <Route path="/sign-up" element={<SignUpForm />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/project/add" element={<AddNewProject />} />
          <Route path="/statistics" element={<p>Statistics</p>} />
          <Route path="/projects/:projectId">
            <Route index element={<Navigate to="epics" replace />} />
            <Route path="epics" element={<p>Epics</p>} />
            <Route path="tasks" element={<p>Tasks</p>} />
            <Route path="members" element={<p>Members</p>} />
            <Route path="edit" element={<p>Details</p>} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<p>Page not found</p>} />
    </Routes>
  );
}
