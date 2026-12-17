import { Link } from "react-router";
import NoProjectsImage from "../../../assets/icons/AddNewProject.svg?react";
import Button from "../../../shared/components/Button";

export default function NoProjects() {
  return (
    <div className="m-auto h-full w-full pt-20">
      <NoProjectsImage className="m-auto max-md:max-w-105" />
      <div className="m-auto text-center lg:w-fit">
        <h2 className="mt-10.75 mb-4 text-[36px] font-semibold text-navy-700 max-md:text-[25px]">
          No Projects
        </h2>
        <p className="text-ink-700 max-md:p-4 lg:w-md">
          You don’t have any projects yet. Start by defining your first
          architectural workspace to begin tracking tasks and epics.
        </p>
        <Button
          label={<Link to="/project/add">Create New Project</Link>}
          style="rounded-sm text-canvas px-6 py-3 font-bold  mt-[43px]"
        />
      </div>
    </div>
  );
}
