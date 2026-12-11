import PageHeader from "../../../shared/components/PageHeader";
import OverLay from "../../../assets/icons/Overlay.svg?react";
import FormField from "../../../shared/components/FormField";
import Input from "../../../shared/components/Input";
import { useState } from "react";
import Button from "../../../shared/components/Button";
export default function AddNewProject() {
  const [Length, setLength] = useState<number>(0);
  return (
    <div className="p-8">
      <PageHeader
        title="Add New Project"
        breadcrumb={[
          { label: "PROJECTS", href: "/projects" },
          { label: "ADD NEW PROJECT" },
        ]}
      />

      <div className="mx-auto mt-10 w-97.5 bg-canvas-alt px-6 py-1 shadow-sm lg:w-2xl lg:px-8">
        {/* Start Header */}
        <div className="flex w-full items-center gap-4 pt-8 pb-10 lg:px-8">
          <OverLay className="max-md:hidden" />

          <div>
            <h2 className="text-[24px] font-semibold text-navy-700">
              Initialize New Project
            </h2>
            <p className="text-[14px] text-ink-700">
              Define the scope and foundational details of your project.
            </p>
          </div>
        </div>
        {/* End Header */}

        <form className="w-full lg:p-8">
          <FormField
            label={
              <>
                Project TITLE <span className="text-error">*</span>
              </>
            }
            htmlFor="projectTitle"
            className="mb-8"
          >
            <Input
              placeholder="Tasks Management project"
              className="bg- w-full bg-brand-100 px-4 py-3"
            />
          </FormField>

          <FormField htmlFor="description" label="Description">
            <textarea
              maxLength={500}
              rows={5}
              placeholder="Provide a high-level overview of the project's architectural objectives and key milestones..."
              className="mb-8 w-full resize-none rounded-md bg-brand-100 p-3"
              onChange={(e) => {
                setLength(e.target.value.length);
              }}
            />
            <p>{Length} / 500 characters</p>
          </FormField>

          <div className="flex flex-col justify-between pt-4 lg:flex-row">
            <Button
              label="Back"
              className="bg-canvas-alt px-6 py-3 text-ink-600"
            />
            <Button
              label="Create Project"
              style="px-8 py-3 text-canvas-alt rounded-[4px]"
              variant="primary"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
