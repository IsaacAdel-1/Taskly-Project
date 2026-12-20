import { useEffect, useState } from "react";
import { getProjectById } from "../../projects/api/getSingleProject";
import type { ApiMember, ApiProject } from "../../projects/types";
import { apiClient } from "../../../shared/lib/apiClient";

export default function useProjectMembers(projectId: string | undefined) {
  const [project, setProject] = useState<ApiProject | null>(null);
  const [members, setMembers] = useState<ApiMember[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const getProjectMembers = async () => {
    if (!projectId) return;
    setIsLoading(true);
    setIsError(false);
    try {
      const projectDetails = await getProjectById(projectId);
      setProject(projectDetails);

      const data = await apiClient("/rest/v1/rpc/get_project_members", "POST", {
        p_project_id: projectId,
      });
      setMembers(data);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProjectMembers();
  }, [projectId]);

  return { project, members, isLoading, isError, getProjectMembers };
}
