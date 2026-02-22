import { apiRequest } from "./apiClient";

export const getJugadorHome = async () => {
  return await apiRequest("/api/jugador/home/");
};
