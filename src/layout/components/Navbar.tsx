import Avatar from "../../shared/components/Avatar";
import ThreeDashes from "../../assets/icons/threeDashes.svg?react";
import type React from "react";

export default function Navbar({
  OpenSidebar,
  setOpenSidebar,
}: {
  OpenSidebar: boolean;
  setOpenSidebar: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const userName = "Isaac Adel";
  const userRole = "Project Mangment";
  return (
    <div className="flex items-center justify-between border-b border-black/10 px-6 py-3">
      <div
        className={`${OpenSidebar ? "md:ms-72.5" : "ms-25.75"} cursor-pointer p-1`}
        onClick={() => setOpenSidebar((prev) => !prev)}
      >
        <ThreeDashes />
      </div>
      <div className="flex items-center gap-4">
        <div>
          <p className="flex justify-end text-[14px] font-semibold text-navy-700">
            {userName}
          </p>
          <p className="flex justify-end text-[10px] font-bold text-navy-700">
            {userRole}
          </p>
        </div>
        <Avatar name={userName} type="solid" className="rounded-lg" />
      </div>
    </div>
  );
}
