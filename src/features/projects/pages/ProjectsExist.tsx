import ProjectCard from "../components/ProjectCard";
import ProjectsHeader from "../components/ProjectsHeader";

export type Project = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
};

export const DUMMY_PROJECTS: Project[] = [
  {
    id: "1",
    title: "Skyline Residence Phase II",
    description:
      "Structural review and aesthetic curation for the high-rise residential complex in the downtown district test.",
    createdAt: "2025-10-12",
  },
  {
    id: "2",
    title: "Harbor Point Redevelopment",
    description:
      "Waterfront mixed-use development with retail space, public promenade and underground parking.",
    createdAt: "2025-10-12",
  },
  {
    id: "3",
    title: "Oakwood Medical Center",
    description:
      "Design and coordination of a new outpatient clinic with surgical suites and diagnostic labs.",
    createdAt: "2025-10-12",
  },
  {
    id: "4",
    title: "Greenfield Logistics Hub",
    description:
      "Warehouse and distribution facility with automated sorting and a solar-ready roof structure.",
    createdAt: "2025-10-12",
  },
  {
    id: "5",
    title: "Riverside Cultural Plaza",
    description:
      "Public plaza with gallery spaces, open-air amphitheater and landscaped walking paths.",
    createdAt: "2025-10-12",
  },
];
export default function ProjectsExist() {
  return (
    <div>
      <ProjectsHeader />
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {DUMMY_PROJECTS.map((pro) => (
          <ProjectCard
            ProjectSummary={pro.description}
            projectTitle={pro.title}
            date={pro.createdAt}
          />
        ))}
      </div>
    </div>
  );
}
