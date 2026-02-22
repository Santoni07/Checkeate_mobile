import { BASE_URL } from "./config";

export const loginUser = async (username: string, password: string) => {
  const response = await fetch(`${BASE_URL}/api/jwt/login/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username,   // 👈 IMPORTANTE
      password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Credenciales inválidas");
  }

  return data;
};
