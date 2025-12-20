import { http } from "./http";

export async function loginApi(email: string, password: string) {
  const { data } = await http.post("/auth/login", { email, password });
  return data as { accessToken: string };
}
