export const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://v4softronic-backend.v4softronic.workers.dev";

export function apiFetch(path: string, init?: RequestInit) {
  return fetch(`${API_URL}${path}`, {
    cache: "no-store",
    ...init,
    credentials: "include",
  });
}
