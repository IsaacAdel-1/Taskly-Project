import Logo from "../../assets/icons/Logo.svg?react";
import Folder from "../../assets/icons/Container.svg?react";
import BarCharts from "../../assets/icons/bar-chart.svg?react";
import ActiveProjectNav from "./ActiveProjectNav";
import { twMerge } from "tailwind-merge";
import LeftArrow from "../../assets/icons/RightArrow.svg?react";
import Logout from "../../assets/icons/Logoutsvg.svg?react";
// import ThreeDashes from "../../assets/icons/threeDashes.svg?react";

import { Link } from "react-router";
import { useMatch } from "react-router";
import { getProjectById } from "../../features/projects/api/getSingleProject";
import { useEffect, useState } from "react";
import type { ApiProject } from "../../features/projects/types";
import { useLogout } from "../../features/auth/hooks/useLogout";

export default function Sidebar({
  OpenSidebar,
  setOpenSidebar,
}: {
  OpenSidebar: boolean;
  setOpenSidebar: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const SidebarItems = [
    { icon: <Folder />, label: "Projects", to: "/projects" },
    { icon: <BarCharts />, label: "My Statistics", to: "/projects" },
  ];
  const { handleLogout, isLoggingOut } = useLogout();
  const match = useMatch("/projects/:projectId/*");
  const projectId = match?.params.projectId;
  const [project, setProject] = useState<ApiProject | null>(null);

  useEffect(() => {
    if (!projectId) {
      setProject(null);
      return;
    }
    getProjectById(projectId)
      .then(setProject)
      .catch(() => setProject(null));
  }, [projectId]);
  return (
    <div
      className={twMerge(
        `" fixed flex h-dvh w-[256px] flex-col justify-between bg-tint-400 p-4`,
        `${!OpenSidebar && "max-md:hidden md:w-19.75"}`,
      )}
    >
      <div>
        <header
          className={`mb-8 flex items-center ${OpenSidebar && "gap-2"} px-2 py-1`}
        >
          <Logo className="size-6 shrink-0" />
          <h2
            className={`text-[20px] font-bold text-navy-700 ${!OpenSidebar && "hidden"}`}
          >
            TASKLY
          </h2>
          {/* <div
            className={`${OpenSidebar ? "ms-20" : "ms-1"} cursor-pointer p-1`}
            onClick={() => setOpenSidebar((prev) => !prev)}
          >
            <ThreeDashes />
          </div> */}
        </header>

        <div>
          <ul className="flex flex-col gap-1">
            {SidebarItems.map((item) => (
              <li>
                <Link
                  to={item.to}
                  className="flex cursor-pointer items-center gap-2 px-3 py-2.5"
                >
                  <p>{item.icon}</p>
                  <p className={`${!OpenSidebar && "hidden"}`}>{item.label}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {project && (
          <div className="mt-4 border-t border-ink-300 pt-6">
            <ActiveProjectNav
              projectName={project?.name}
              OpenSidebar={OpenSidebar}
            />
          </div>
        )}
      </div>
      {/* End Section of Sidebar */}
      <div className="flex flex-col">
        <button
          className="flex cursor-pointer items-center gap-3 px-3 py-2.5 text-[14px] text-navy-700"
          onClick={() => {
            setOpenSidebar((prev) => !prev);
          }}
        >
          <LeftArrow />{" "}
          <p className={`${!OpenSidebar && "hidden"}`}> Collapse </p>
        </button>
        <button
          className="flex items-center gap-3 px-3 py-2.5 text-[14px] text-error"
          onClick={() => handleLogout()}
          disabled={isLoggingOut}
        >
          <Logout />
          <p className={`${!OpenSidebar && "hidden"}`}> Logout </p>
        </button>
      </div>
    </div>
  );
}
