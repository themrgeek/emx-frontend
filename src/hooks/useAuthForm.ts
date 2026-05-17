import { useCallback, useState } from "react";
import type { AuthTab } from "@/hooks/useAuthTabs";
import { authService } from "@/services/authService";
import { authStorage } from "@/utils/authStorage";
import { validateAuthForm } from "@/utils/authValidation";

type AuthFormState = {
  emailOrUsername: string;
  password: string;
  confirmPassword: string;
  keepAuthenticated: boolean;
};

const initialFormState: AuthFormState = {
  emailOrUsername: "",
  password: "",
  confirmPassword: "",
  keepAuthenticated: false,
};

type AuthFormField = keyof Pick<
  AuthFormState,
  "emailOrUsername" | "password" | "confirmPassword"
>;

export const useAuthForm = (activeTab: AuthTab) => {
  const [form, setForm] = useState<AuthFormState>(initialFormState);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetForm = useCallback(() => {
    setForm(initialFormState);
    setError(null);
  }, []);

  const updateField = useCallback(
    (field: AuthFormField) => (value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
      setError(null);
    },
    [],
  );

  const toggleKeepAuthenticated = useCallback(() => {
    setForm((prev) => ({
      ...prev,
      keepAuthenticated: !prev.keepAuthenticated,
    }));
  }, []);

  const handleSubmit = useCallback(async () => {
    const validationError = validateAuthForm(activeTab, form);

    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const credentials = {
        emailOrUsername: form.emailOrUsername.trim(),
        password: form.password,
      };

      const response =
        activeTab === "login"
          ? await authService.login(credentials)
          : await authService.signup({
              ...credentials,
              confirmPassword: form.confirmPassword,
            });

      authStorage.save(response.token, form.keepAuthenticated);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [activeTab, form]);

  return {
    form,
    isLoading,
    error,
    resetForm,
    updateField,
    toggleKeepAuthenticated,
    handleSubmit,
  };
};
