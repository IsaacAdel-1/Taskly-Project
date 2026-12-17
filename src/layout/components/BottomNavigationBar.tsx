import { NavLink, useParams } from "react-router";
import EpicsIcon from "../../assets/icons/Epics.svg?react";
import TasksIcon from "../../assets/icons/Tasks.svg?react";
import ProjectsIcon from "../../assets/icons/Container.svg?react";
import MembersIcon from "../../assets/icons/Members.svg?react";
import DetailsIcon from "../../assets/icons/Detailssvg.svg?react";

export default function BottomNav() {
  const { projectId } = useParams<{ projectId: string }>();
  const base = projectId ? `/projects/${projectId}` : null;

  const items = [
    { label: "Epics", Icon: EpicsIcon, to: base && `${base}/epics` },
    { label: "Tasks", Icon: TasksIcon, to: base && `${base}/tasks` },
    { label: "Projects", Icon: ProjectsIcon, to: "/projects", end: true },
    { label: "Members", Icon: MembersIcon, to: base && `${base}/members` },
    { label: "Details", Icon: DetailsIcon, to: base && `${base}/edit` },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around bg-[#EEF1FF] md:hidden">
      {items.map(
        (item) =>
          item.to && (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 text-xs ${
                  isActive ? "font-bold text-navy-700" : "text-ink-700"
                }`
              }
            >
              <item.Icon className="size-6" />
              {item.label}
            </NavLink>
          ),
      )}
    </nav>
  );
}
