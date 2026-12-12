import { apiClient } from "../../../shared/lib/apiClient";

const GetProjects = async () => {
  const response = await apiClient("/rest/v1/projects");
  console.log(response);

  return response;
};
export default GetProjects;
