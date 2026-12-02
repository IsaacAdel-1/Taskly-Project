import { useState } from "react";
import Project from "../../assets/icons/Vector.svg?react";
import ArrowUp from "../../assets/icons/arrow-up.svg?react";
import EpicsIcon from "../../assets/icons/Epic.svg?react";
import TasksIcon from "../../assets/icons/Tasks.svg?react";
import MembersIcon from "../../assets/icons/Members.svg?react";
import DetailsIcon from "../../assets/icons/Detailssvg.svg?react";
import { NavLink, useParams } from "react-router";

export default function ActiveProjectNav({
  projectName,
}: {
  projectName: string;
}) {
  const { projectId } = useParams();
  const [isOpen, setIsOpen] = useState(false);
  const projectLinks = [
    { label: "Epics", path: "epics", icon: EpicsIcon },
    { label: "Tasks", path: "tasks", icon: TasksIcon },
    { label: "Members", path: "members", icon: MembersIcon },
    { label: "Details", path: "details", icon: DetailsIcon },
  ];
  return (
    <div>
      <button className="flex items-center gap-3 py-3.5 ps-[13.67px]">
        <Project />
        {projectName}
        <ArrowUp
          className={`${!isOpen && "rotate-180"}`}
          onClick={() => setIsOpen((prev) => !prev)}
        />
      </button>

      {isOpen && (
        <ul className="flex flex-col gap-1 bg-white p-2">
          {projectLinks.map((link) => (
            <li key={link.label}>
              <NavLink
                to={`/projects/${projectId}/${link.path}`}
                className="flex items-center gap-2 px-4 py-2.5"
              >
                <link.icon />
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
