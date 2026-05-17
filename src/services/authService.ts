export type LoginCredentials = {
  emailOrUsername: string;
  password: string;
};

export type SignupCredentials = LoginCredentials & {
  confirmPassword: string;
};

export type AuthResponse = {
  token: string;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ""; // Here we'll connect to the backend API

const parseAuthError = async (
  response: Response,
  fallbackMessage: string,
): Promise<never> => {
  try {
    const data = (await response.json()) as { message?: string };
    throw new Error(data.message ?? fallbackMessage);
  } catch (error) {
    if (error instanceof Error && error.message !== fallbackMessage) {
      throw error;
    }
    throw new Error(fallbackMessage, { cause: error });
  }
};

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      return parseAuthError(
        response,
        "Login failed. Please check your credentials.",
      );
    }

    return response.json() as Promise<AuthResponse>;
  },

  async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      return parseAuthError(response, "Sign up failed. Please try again.");
    }

    return response.json() as Promise<AuthResponse>;
  },
};
