import { api } from "./client";
import type { LoginResponse, SuperAdminUser } from "@/lib/types";

export async function login(
  email: string,
  password: string
): Promise<LoginResponse> {
  const { data } = await api.post("/super-admin/login", { email, password });
  return data;
}

export async function signup(payload: {
  email: string;
  password: string;
  name: string;
  phoneNumber: string;
  designation: string;
  accessLevel?: string;
}): Promise<{ id: string; email: string; name: string }> {
  const { data } = await api.post("/super-admin/signup", payload);
  return data;
}

export async function getProfile(): Promise<SuperAdminUser> {
  const { data } = await api.get("/super-admin/profile");
  return data;
}

export async function logout(): Promise<void> {
  await api.post("/super-admin/logout");
}
