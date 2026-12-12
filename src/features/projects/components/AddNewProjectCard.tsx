import { Link } from "react-router";
import AddProject from "../../../assets/icons/AddProject.svg?react";

export default function AddNewProjectCard() {
  return (
    <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-[#C3C6D633] bg-canvas-alt py-[76.5px]">
      <Link to="/project/add">
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl">
          <div className="h-12 w-12 bg-tint-400 p-3.5">
            <AddProject />
          </div>
          <p className="w-fit text-[14px] font-semibold text-ink-700">
            ADD PROJECT
          </p>
        </div>
      </Link>
    </div>
  );
}
