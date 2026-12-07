import Avatar from "../../shared/components/Avatar";

export default function Navbar() {
  const userName = "Isaac Adel";
  const userRole = "Project Mangment";
  return (
    <div className="flex items-center justify-end border-b border-black/10 px-6 py-3">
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
