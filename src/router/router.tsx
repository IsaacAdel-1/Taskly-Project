import { Routes, Route, Navigate } from "react-router";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/projects" replace />} />

      <Route path="">
        <Route path="/projects" />
        <Route path="/statics" />
        <Route path="/projects/:projectId">
          <Route index />
          <Route path="epics" />
          <Route path="tasks" />
          <Route path="members" />
          <Route path="details" />
        </Route>
      </Route>
    </Routes>
  );
}
