import { apiRequest } from "./apiClient";

export const getRoles = async () => {
  return await apiRequest("/api/me/roles/");
};
