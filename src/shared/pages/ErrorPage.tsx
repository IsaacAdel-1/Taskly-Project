import SomethingWentError from "../../assets/icons/SomethingWentError.svg?react";
import Button from "../components/Button";

export default function ErrorPage({
  loadProjects,
  type,
}: {
  loadProjects: () => void;
  type: "projects" | "members";
}) {
  return (
    <div className="pt-50">
      <SomethingWentError className="m-auto" />
      <div className="m-auto text-center">
        <p className="mt-6 text-[20px] font-bold tracking-[-0.2px] text-navy-700">
          Something went wrong
        </p>

        <p className="mx-auto mt-2 max-w-md text-ink-700">
          We're having trouble retrieving your projects{" "}
          {type === "members" && "members"} right now. Please try again in a
          moment.
        </p>

        <Button
          label="Retry Connection"
          variant="dark"
          style="rounded-[2px] mt-6 px-6 py-2.5 text-canvas-alt "
          onClick={() => {
            loadProjects();
          }}
        />
      </div>
    </div>
  );
}
