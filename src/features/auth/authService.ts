import { getErrorMessage } from "../../app/apiError";

// Login de verdad: POST /auth/login con el correo y la contraseña.
// La API responde { accessToken } (un JWT). El usuario se pide después a /auth/me
export async function login(email: string, password: string): Promise<string> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    // 401: "Correo o contraseña incorrectos". 429: demasiados intentos
    const data: unknown = await response.json().catch(() => null);
    throw new Error(
      response.status === 401
        ? "Correo o contraseña incorrectos."
        : getErrorMessage({ data }) || `Error ${response.status}`,
    );
  }
  const { accessToken }: { accessToken: string } = await response.json();
  return accessToken;
}
