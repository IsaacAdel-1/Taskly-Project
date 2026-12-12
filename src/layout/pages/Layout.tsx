import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router";
import BottomNav from "../components/BottomNavigationBar";

export default function Layout() {
  const [OpenSidebar, setOpenSidebar] = useState(true);
  return (
    <div className="min-h-dvh w-full">
      <Sidebar OpenSidebar={OpenSidebar} setOpenSidebar={setOpenSidebar} />
      <div
        className={`flex min-h-dvh flex-col ${OpenSidebar ? "md:ms-64" : "md:ms-20"} `}
      >
        <Navbar />
        <div className="h-full w-full bg-canvas pb-8">
          <Outlet />{" "}
        </div>
        <div className="md:hidden">
          <BottomNav />
        </div>
      </div>
    </div>
  );
}
