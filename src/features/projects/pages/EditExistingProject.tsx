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
import { useNavigate, useParams } from "react-router";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { getProjectById } from "../api/getSingleProject";
import { type ApiProject } from "../types";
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
export default function EditExistProject() {
  const { projectId } = useParams();

  const [project, setProject] = useState<ApiProject | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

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

  useEffect(() => {
    const loadProject = async () => {
      if (!projectId) return;
      try {
        setIsError(false);
        const data = await getProjectById(projectId);
        if (!data) {
          throw new Error("Can't fetch project");
        }
        setProject(data);
        reset({ projectTitle: data.name, description: data.description ?? "" });
      } catch (error) {
        setIsError(true);
        setError("root", { message: (error as Error).message });
      } finally {
        setIsLoading(false);
      }
    };
    loadProject();
  }, [projectId]);
  const descriptionLength = watch("description")?.length ?? 0;

  const navigate = useNavigate();
  const onSubmit = async (data: FormValues) => {
    const body = {
      name: data.projectTitle,
      description: data.description ?? "",
    };
    try {
      await apiClient(`/rest/v1/projects?id=eq.${projectId}`, "PATCH", body);

      toast.success("Project updated successfully");
      navigate("/projects");
    } catch (error) {
      const message =
        (error instanceof Error && error.message) ||
        "Something went wrong, try again later";
      toast.error(`Failed to update project: ${message}`);
      setError("root", { message: message });
    }
  };
  if (isLoading) return <p>Loading...</p>;
  if (isError)
    return (
      <p className="text-[10px] text-error">
        {errors.root?.message ?? "Failed to load project."}
      </p>
    );
  return (
    <div className="p-8 pb-10">
      <PageHeader
        title="Edit Project"
        breadcrumb={[
          { label: "PROJECTS", href: "/projects" },
          { label: project?.name ?? "" },
          { label: "EDIT" },
        ]}
      />

      <div className="mx-auto mt-10 w-full max-w-2xl rounded-lg bg-canvas-alt px-6 shadow-sm lg:w-2xl lg:px-8">
        {/* Start Header */}
        <div className="flex w-full items-center gap-4 pt-8 pb-10 lg:px-8">
          <OverLay className="max-md:hidden" />

          <div>
            <h2 className="text-[24px] font-semibold text-navy-700">
              Edit Project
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
              label={isSubmitting ? "Saving..." : "Save Changes"}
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

        <div className="-mx-8 rounded-b-lg border-t border-black/5 bg-tint-400 px-8 py-6 max-md:-mx-6">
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
