import { useEffect, useState } from "react";
import LoadingProjects from "./LoadingProjects";
import NoProjects from "./NoProjects";
import ProjectsError from "./ProjectsError";
import ProjectsExist from "./ProjectsExist";
import GetProjects from "../api/projectsApi";
import type { ApiProject } from "../types";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<ApiProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const loadProjects = async () => {
    setIsError(false);
    setIsLoading(true);
    try {
      const data = await GetProjects();
      setProjects(data);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    loadProjects();
  }, []);
  if (isLoading) return <LoadingProjects />;
  if (isError) return <ProjectsError loadProjects={loadProjects} />;
  if (projects.length < 1) return <NoProjects />;
  return (
    <div>
      {/* <NoProjects /> */}
      <ProjectsExist projects={projects} />
    </div>
  );
}
