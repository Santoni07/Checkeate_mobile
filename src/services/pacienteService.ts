import { apiRequest } from "./apiClient";

export const getPacienteHome = async () => {
  return await apiRequest("/api/paciente/home/");
};
