import { api } from "./client";
import type { DemoSession, CreateDemoPayload } from "@/lib/types";

export async function listDemos(): Promise<DemoSession[]> {
  const { data } = await api.get("/super-admin/demo");
  return data;
}

export async function getDemo(id: string): Promise<DemoSession> {
  const { data } = await api.get(`/super-admin/demo/${id}`);
  return data;
}

export async function startDemo(
  payload: CreateDemoPayload
): Promise<DemoSession> {
  const { data } = await api.post("/super-admin/demo/start", payload);
  return data;
}

export async function advanceDemo(
  id: string,
  endpoint: string,
  body?: Record<string, unknown>
): Promise<void> {
  await api.post(`/super-admin/demo/${id}/${endpoint}`, body ?? {});
}

export async function sendWelcome(id: string): Promise<void> {
  const { data } = await api.post(`/super-admin/demo/${id}/welcome`);
  return data;
}
