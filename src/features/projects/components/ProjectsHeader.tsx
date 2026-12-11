import Button from "../../../shared/components/Button";
import PageHeader from "../../../shared/components/PageHeader";

export default function ProjectsHeader({ loading }: { loading: boolean }) {
  return (
    <PageHeader
      title="Projects"
      subtitle="Manage and curate your projects"
      actions={
        <Button
          label="Create New Project"
          style="rounded-sm text-canvas px-6 py-3 font-bold max-md:hidden"
        />
      }
      loading={loading}
    />
  );
}
