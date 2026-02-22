import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = "http://192.168.0.10:8000";

export const login = async (username: string, password: string) => {
  const response = await fetch(`${BASE_URL}/api/jwt/login/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Login incorrecto");
  }

  await AsyncStorage.setItem("accessToken", data.access);
  await AsyncStorage.setItem("refreshToken", data.refresh);

  return data;
};
