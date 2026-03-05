import { apiFetch, setAccessToken, clearAccessToken } from "./api";

type TokenResponse = {
  access_token: string;
  token_type: string; // geralmente "bearer"
};

// FastAPI OAuth2PasswordRequestForm espera campos: username, password
export async function login(username: string, password: string): Promise<void> {
  const form = new URLSearchParams();
  form.set("username", username);
  form.set("password", password);

  const data = await apiFetch<TokenResponse>("/users/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: form.toString(),
  });

  setAccessToken(data.access_token);
}

export function logout(): void {
  clearAccessToken();
}