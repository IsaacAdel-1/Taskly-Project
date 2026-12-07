import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router";

export default function Layout() {
  const [OpenSidebar, setOpenSidebar] = useState(true);
  return (
    <div>
      <Sidebar OpenSidebar={OpenSidebar} setOpenSidebar={setOpenSidebar} />
      <div>
        <Navbar />
        <div>
          <Outlet />{" "}
        </div>
      </div>
    </div>
  );
}
