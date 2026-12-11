import NoProjectsImage from "../../../assets/icons/AddNewProject.svg?react";
import Button from "../../../shared/components/Button";

export default function NoProjects() {
  return (
    <div className="m-auto h-full w-full pt-20">
      <NoProjectsImage className="m-auto" />
      <div className="m-auto w-fit text-center">
        <h2 className="mt-10.75 mb-4 text-[36px] font-semibold text-navy-700">
          No Projects
        </h2>
        <p className="w-md text-ink-700">
          You don’t have any projects yet. Start by defining your first
          architectural workspace to begin tracking tasks and epics.
        </p>
        <Button
          label="Create New Project"
          style="rounded-sm text-canvas px-6 py-3 font-bold max-md:hidden mt-[43px]"
        />
      </div>
    </div>
  );
}
