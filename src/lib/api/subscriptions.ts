import { request } from "./client";

export async function createSubscription() {
  const subscription = await request<{ token: string }>("/subscription/create", { method: "POST" });
  return subscription!.token;
}

export async function setSubscriptionActive(token: string, active: boolean) {
  await request("/subscription", {
    method: active ? "POST" : "DELETE",
    headers: { "x-subscription-token": token },
  });
}
