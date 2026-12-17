import { Link } from "react-router";
import { PROJECT_LINKS } from "../constants";
import type { ProjectCardProps } from "../types";

export default function ProjectCard({
  projectTitle,
  ProjectSummary,
  date,
  id,
}: ProjectCardProps) {
  const CreatedAt = new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return (
    <div className="rounded-lg border border-[#C3C6D633] bg-canvas-alt p-6">
      <div>
        <h2 className="text-[18px] font-semibold text-navy-700">
          <Link to={`/projects/${id}/epics`} className="hover:underline">
            {projectTitle}
          </Link>
        </h2>
        <p className="mt-2 line-clamp-3 text-[14px] text-ink-700">
          {ProjectSummary}
        </p>

        <ul className="mt-2 flex items-center justify-between gap-[14.33px] pt-4 pb-1">
          {PROJECT_LINKS.map((link) => {
            const isEdit = link.label === "Edit";
            return (
              <li className={`${isEdit && "max-lg:hidden"} `}>
                <Link
                  to={`/projects/${id}/${link.path}`}
                  className="flex items-center gap-1"
                >
                  <link.icon />
                  <p className="text-[10px] font-bold text-navy-700">
                    {link.label}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mt-2 flex justify-between pt-[18.5px]">
        <p className="text-[11px] font-bold text-ink-400">CREATED AT</p>
        <p className="text-[14px] text-ink-700">{CreatedAt}</p>
      </div>
    </div>
  );
}
