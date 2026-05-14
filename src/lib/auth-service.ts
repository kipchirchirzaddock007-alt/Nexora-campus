export const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
export const defaultUserId = "sample-user";

export interface AuthResponse {
  token?: string;
  user?: {
    email: string;
    fullName: string;
  };
  message?: string;
  error?: string;
}

async function request(path: string, body: Record<string, unknown>) {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return response.json() as Promise<AuthResponse>;
}

export const signIn = (email: string, password: string) => request("/api/auth/signin", { email, password });
export const signUp = (fullName: string, email: string, password: string) => request("/api/auth/signup", { fullName, email, password });
export const forgotPassword = (email: string) => request("/api/auth/forgot-password", { email });
