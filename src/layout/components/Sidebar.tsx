import Logo from "../../assets/icons/Logo.svg?react";
import Folder from "../../assets/icons/Container.svg?react";
import BarCharts from "../../assets/icons/bar-chart.svg?react";
import ActiveProjectNav from "./ActiveProjectNav";

export default function Sidebar() {
  const SidebarItems = [
    { icon: <Folder />, label: "Projects" },
    { icon: <BarCharts />, label: "My Statistics" },
  ];
  return (
    <div className="fixed h-dvh w-[256px] bg-tint-400 p-4">
      <header className="mb-8 flex items-center gap-2 px-2 py-1">
        <Logo />
        <h2 className="text-[20px] font-bold text-navy-700">TASKLY</h2>
      </header>

      <div>
        <ul className="flex flex-col gap-1">
          {SidebarItems.map((item) => (
            <li className="flex cursor-pointer items-center gap-2 px-3 py-2.5">
              {item.icon}
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 rounded-t-md bg-brand-100">
        <ActiveProjectNav projectName="Isaac" />
      </div>
    </div>
  );
}
