import AsyncStorage from "@react-native-async-storage/async-storage";
import { BASE_URL } from "../api/config";

export const apiRequest = async (
  endpoint: string,
  method: string = "GET",
  body?: any,
) => {
  const access = await AsyncStorage.getItem("accessToken");
  const profileId = await AsyncStorage.getItem("activeProfileId");

  const headers: any = {
    "Content-Type": "application/json",
  };

  if (access) {
    headers["Authorization"] = `Bearer ${access}`;
  }

  if (profileId) {
    headers["X-Profile-Id"] = profileId;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error en API");
  }

  return data;
};
