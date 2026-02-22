import { BASE_URL } from "../api/config";
import { apiRequest } from "./apiClient";

export const getMisRegistros = async () => {
  return await apiRequest("/api/jugador/registros/");
};
export const getEstudioRegistroPdfUrl = (id: number) => {
  return `${BASE_URL}/api/registros-medicos/estudios/${id}/pdf/`;
};
export const getMisEstudiosRegistro = async () => {
  return await apiRequest("/api/jugador/estudios/");
};
