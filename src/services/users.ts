import { apiFetch } from "./api";

export type CreateUserPayload = {
  email: string;
  password: string;
};

export async function createUser(payload: CreateUserPayload): Promise<void> {
  await apiFetch("/users/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}