import Logo from "../../assets/icons/Logo.svg?react";
import Folder from "../../assets/icons/Container.svg?react";
import BarCharts from "../../assets/icons/bar-chart.svg?react";
import ActiveProjectNav from "./ActiveProjectNav";
import { twMerge } from "tailwind-merge";
import LeftArrow from "../../assets/icons/RightArrow.svg?react";
import Logout from "../../assets/icons/Logoutsvg.svg?react";
import ThreeDashes from "../../assets/icons/threeDashes.svg?react";

export default function Sidebar({
  OpenSidebar,
  setOpenSidebar,
}: {
  OpenSidebar: boolean;
  setOpenSidebar: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const SidebarItems = [
    { icon: <Folder />, label: "Projects" },
    { icon: <BarCharts />, label: "My Statistics" },
  ];
  return (
    <div
      className={twMerge(
        `fixed flex h-dvh w-[256px] flex-col justify-between bg-tint-400 p-4`,
        `${!OpenSidebar && "w-19.75"}`,
      )}
    >
      <div>
        <header className="mb-8 flex items-center gap-2 px-2 py-1">
          <Logo className="" />
          <h2
            className={`text-[20px] font-bold text-navy-700 ${!OpenSidebar && "hidden"}`}
          >
            TASKLY
          </h2>
          <div
            className={`${OpenSidebar ? "md:ms-20" : "ms-2.75"} cursor-pointer p-1`}
            onClick={() => setOpenSidebar((prev) => !prev)}
          >
            <ThreeDashes />
          </div>
        </header>

        <div>
          <ul className="flex flex-col gap-1">
            {SidebarItems.map((item) => (
              <li className="flex cursor-pointer items-center gap-2 px-3 py-2.5">
                <p>{item.icon}</p>
                <p className={`${!OpenSidebar && "hidden"}`}>{item.label}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 border-t border-ink-300 pt-6">
          <ActiveProjectNav projectName="Isaac" OpenSidebar={OpenSidebar} />
        </div>
      </div>
      <div className="flex flex-col">
        <button
          className="flex cursor-pointer items-center gap-3 px-3 py-2.5 text-[14px] text-navy-700"
          onClick={() => {
            // console.log("collapse clicked");
            setOpenSidebar((prev) => !prev);
          }}
        >
          <LeftArrow />{" "}
          <p className={`${!OpenSidebar && "hidden"}`}> Collapse </p>
        </button>
        <button className="flex items-center gap-3 px-3 py-2.5 text-[14px] text-error">
          <Logout />
          <p className={`${!OpenSidebar && "hidden"}`}> Logout </p>
        </button>
      </div>
    </div>
  );
}
