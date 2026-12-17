import PageHeader from "../../../shared/components/PageHeader";
import OverLay from "../../../assets/icons/Overlay.svg?react";
import FormField from "../../../shared/components/FormField";
import Input from "../../../shared/components/Input";
import ErrorAlert from "../../../assets/icons/errorAlert.svg?react";
import Button from "../../../shared/components/Button";
import LightbulbIcon from "../../../assets/icons/LightbulbIcon.svg?react";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiClient } from "../../../shared/lib/apiClient";
import { useNavigate } from "react-router";
import { toast } from "sonner";
const schema = z.object({
  projectTitle: z
    .string()
    .trim()
    .min(3, "Project title must be at least 3 characters.")
    .max(100, "Project title must be at most 100 characters."),
  description: z
    .string()
    .max(500, "Description must be at most 500 characters.")
    .optional(),
});
type FormValues = z.infer<typeof schema>;
export default function AddNewProject() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { projectTitle: "", description: "" },
  });

  const descriptionLength = watch("description")?.length ?? 0;

  const navigate = useNavigate();
  const onSubmit = async (data: FormValues) => {
    const body = {
      name: data.projectTitle,
      description: data.description || undefined,
    };
    try {
      await apiClient("/rest/v1/projects", "POST", body);
      reset();
      toast.success("Project created successfully");
    } catch (error) {
      const message =
        (error instanceof Error && error.message) ||
        "Failed To Add New Project, Try Again Later";
      toast.error(message);
      setError("root", { message: message });
    }
  };
  return (
    <div className="p-8 pb-10">
      <PageHeader
        title="Add New Project"
        breadcrumb={[
          { label: "PROJECTS", href: "/projects" },
          { label: "ADD NEW PROJECT" },
        ]}
      />

      <div className="mx-auto mt-10 w-full max-w-2xl rounded-lg bg-canvas-alt px-6 shadow-sm lg:w-2xl lg:px-8">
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

        <form
          className="w-full lg:p-8"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <FormField
            label={
              <>
                Project Title <span className="text-error">*</span>
              </>
            }
            htmlFor="projectTitle"
            className=""
          >
            <Input
              placeholder="Tasks Management project"
              className="w-full bg-brand-100 px-4 py-3"
              {...register("projectTitle")}
              id="projectTitle"
            />
          </FormField>
          {errors.projectTitle && (
            <p className="flex items-center gap-[2.33px] text-[12px] text-error">
              <ErrorAlert />
              {errors.projectTitle?.message}
            </p>
          )}
          <FormField
            htmlFor="description"
            label="Description"

            className="mt-8"
          >
            <textarea
              id="description"
              maxLength={500}
              rows={5}
              placeholder="Provide a high-level overview of the project's architectural objectives and key milestones..."
              className="w-full resize-none rounded-md bg-brand-100 p-3"

              {...register("description")}
            />
            <p className="mb-8 flex justify-end text-[11px] font-bold text-ink-600">
              {descriptionLength} / 500 characters
            </p>
          </FormField>
          {errors.description && (
            <p className="flex items-center gap-[2.33px] text-[12px] text-error">
              <ErrorAlert />
              {errors.description?.message}
            </p>
          )}
          <div className="flex flex-col justify-between pt-4 lg:flex-row">
            <Button
              label="Back"
              className="bg-canvas-alt px-6 py-3 text-ink-600"
              type="button"
              onClick={() => navigate("/projects")}
            />
            <Button
              label={isSubmitting ? "Creating..." : "Create Project"}
              style="px-8 py-3 text-canvas-alt rounded-[4px]"
              variant="primary"
              type="submit"
              disabled={isSubmitting}
            />
          </div>

          {errors.root && (
            <p className="mt-4 text-center text-[12px] text-error">
              {errors.root.message}
            </p>
          )}
        </form>

        <div className="w -mx-8 rounded-b-lg border-t border-black/5 bg-tint-400 px-8 py-6 max-md:-mx-6">
          <p className="flex items-center gap-2 text-[11px] text-ink-500">
            <LightbulbIcon className="size-3.5 shrink-0" />
            <span>
              <span className="font-bold">Pro Tip:</span> You can invite project
              members and assign epics immediately after the initial creation
              process.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
