import { fetcher } from "@/services/api";

export interface LoginPayload {
  email: string;
  password: string;
}

export async function login(payload: LoginPayload) {
  return fetcher<{ message: string; user: { email: string } }>("/api/auth", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
