import AddNewProject from "./AddNewProject";
import LoadingProjects from "./LoadingProjects";
import NoProjects from "./NoProjects";
import ProjectsError from "./ProjectsError";
import ProjectsExist from "./ProjectsExist";

export default function ProjectsPage() {
  const isProjectsExist = true;
  return (
    <div>
      {isProjectsExist ? (
        // <ProjectsExist />
        <AddNewProject />
      ) : (
        <NoProjects />
      )}
    </div>
  );
}
