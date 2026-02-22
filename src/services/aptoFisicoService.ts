import { BASE_URL } from "../api/config";
import { apiRequest } from "./apiClient";

// 📋 Lista
export const getMisAptos = async () => {
  return await apiRequest("/api/aptos/general/");
};

// 🔎 Detalle completo
export const getDetalleApto = async (id: number) => {
  return await apiRequest(`/api/aptos/general/${id}/`);
};

export const getAptoPdfUrl = (id: number) => {
  return `${BASE_URL}/api/aptos/general/${id}/pdf/`;
};
export const getPacienteEstudiosApto = async () => {
  return await apiRequest("/api/paciente/estudios-apto/");
};

export const getEstudioAptoPdfUrl = (id: number) => {
  return `${BASE_URL}/api/aptos/estudios/${id}/pdf/`;
};
