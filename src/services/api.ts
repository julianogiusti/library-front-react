const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  throw new Error("VITE_API_URL não definido. Crie .env.local");
}

export function getAccessToken(): string | null {
  return localStorage.getItem("access_token");
}

export function setAccessToken(token: string): void {
  localStorage.setItem("access_token", token);
}

export function clearAccessToken(): void {
  localStorage.removeItem("access_token");
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  headers?: Record<string, string>;
  body?: BodyInit | null;
  auth?: boolean; // se true, injeta Authorization: Bearer
};

export async function apiFetch<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const url = `${API_URL}${path}`;
  const headers: Record<string, string> = {
    ...(options.headers ?? {}),
  };

  if (options.auth) {
    const token = getAccessToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const resp = await fetch(url, {
    method: options.method ?? "GET",
    headers,
    body: options.body ?? null,
  });

  // tenta capturar erro json/text pra facilitar debug
  if (!resp.ok) {
    const contentType = resp.headers.get("content-type") ?? "";
    let detail: unknown = null;

    try {
      if (contentType.includes("application/json")) detail = await resp.json();
      else detail = await resp.text();
    } catch {
      detail = null;
    }

    throw new Error(
      `HTTP ${resp.status} ${resp.statusText} em ${path} | detalhe: ${JSON.stringify(detail)}`
    );
  }

  // alguns endpoints podem retornar 204
  if (resp.status === 204) return undefined as T;

  return (await resp.json()) as T;
}