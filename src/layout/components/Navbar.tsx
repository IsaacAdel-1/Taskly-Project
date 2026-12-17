import { getCookie } from "../../features/auth/utils/getFromCookies";
import Avatar from "../../shared/components/Avatar";
import BurgerMeal from "../../assets/icons/threeDashes.svg?react";
export default function Navbar({
  setOpenSidebar,
}: {
  setOpenSidebar: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const userName = getCookie("user_name") ? getCookie("user_name") : null;
  const jobTitle = getCookie("job_title");
  return (
    <div className="flex w-full items-center border-b border-black/10 px-6 py-3">
      <div className="flex w-full items-center gap-4 max-md:justify-between md:justify-end">
        <div className="max-md:hidden">
          <p className="flex justify-end text-[14px] font-semibold text-navy-700">
            {userName}
          </p>
          <p className="flex justify-end text-[10px] font-bold text-navy-700">
            {jobTitle}
          </p>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <BurgerMeal onClick={() => setOpenSidebar((prev) => !prev)} />
          <p className="truncate-[-.2px] font-bold text-navy-700">TASKLY</p>
        </div>

        <Avatar name={userName ?? ""} type="solid" className="rounded-lg" />
      </div>
    </div>
  );
}
