import type { AuthTab } from "@/hooks/useAuthTabs";

type AuthFormValues = {
  emailOrUsername: string;
  password: string;
  confirmPassword: string;
};

const MIN_PASSWORD_LENGTH = 8;

export const validateAuthForm = (
  activeTab: AuthTab,
  values: AuthFormValues,
): string | null => {
  const emailOrUsername = values.emailOrUsername.trim();

  if (!emailOrUsername) {
    return "Email or username is required.";
  }

  if (emailOrUsername.length < 3) {
    return "Email or username must be at least 3 characters.";
  }

  if (!values.password) {
    return "Password is required.";
  }

  if (values.password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }

  if (activeTab !== "signup") {
    return null;
  }

  if (!values.confirmPassword) {
    return "Please confirm your password.";
  }

  if (values.password !== values.confirmPassword) {
    return "Passwords do not match.";
  }

  return null;
};
