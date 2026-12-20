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

export type MemberRole = "owner" | "admin" | "member" | "viewer";

export type ApiMember = {
  id: string;
  project_id: string;
  user_id: string;
  role: MemberRole;
  created_at: string;
  email: string | null;
  name: string | null;
};
