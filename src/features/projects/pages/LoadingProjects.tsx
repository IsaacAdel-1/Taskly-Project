import ProjectCardSkeleton from "../components/ProjectCardSkeleton";
import ProjectsHeader from "../components/ProjectsHeader";

export default function LoadingProjects() {
  return (
    <div className="">
      <ProjectsHeader loading={true} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <ProjectCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
