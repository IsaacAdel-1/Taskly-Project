import { apiClient } from "../../../shared/lib/apiClient";
import type { ApiProject } from "../types";

export const getProjectById = async (id: string): Promise<ApiProject> => {
  const data: ApiProject[] = await apiClient(
    `/rest/v1/projects?id=eq.${id}&select=*`,
  );
  return data[0];
};
