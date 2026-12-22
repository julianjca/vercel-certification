const API_URL = "https://vercel-daily-news-api.vercel.app/api";
const BYPASS_TOKEN = process.env.VERCEL_PROTECTION_BYPASS;
if (!BYPASS_TOKEN) throw new Error("VERCEL_PROTECTION_BYPASS is not set");

export async function request<T>(path: string, init?: RequestInit): Promise<T | null> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { "x-vercel-protection-bypass": BYPASS_TOKEN!, ...init?.headers },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${init?.method ?? "GET"} ${path} failed: ${res.status}`);
  const json: { data: T } = await res.json();
  return json.data;
}
