import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Layout() {
  const [OpenSidebar, setOpenSidebar] = useState(false);
  return (
    <div>
      <Sidebar OpenSidebar={OpenSidebar} setOpenSidebar={setOpenSidebar} />
      <div>
        <Navbar OpenSidebar={OpenSidebar} setOpenSidebar={setOpenSidebar} />
        <div></div>
      </div>
    </div>
  );
}
