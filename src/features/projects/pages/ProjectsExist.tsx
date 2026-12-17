import AddNewProjectCard from "../components/AddNewProjectCard";
import ProjectCard from "../components/ProjectCard";
import ProjectsHeader from "../components/ProjectsHeader";
import type { ApiProject } from "../types";

export default function ProjectsExist({
  projects,
}: {
  projects: ApiProject[];
}) {
  return (
    <div className="p-8">
      <ProjectsHeader />
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {projects.map((pro) => (
          <ProjectCard
            ProjectSummary={pro.description ?? ""}
            projectTitle={pro.name}
            date={pro.created_at}
            id={pro.id}
            key={pro.id}
          />
        ))}
        <AddNewProjectCard />
      </div>
    </div>
  );
}
