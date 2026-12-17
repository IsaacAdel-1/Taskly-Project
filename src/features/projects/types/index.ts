export type ProjectCardProps = {
  projectTitle: string;
  ProjectSummary: string;
  date: string;
  id: string;
};

export type ApiProject = {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
  created_by: string;
  updated_at: string;
};
