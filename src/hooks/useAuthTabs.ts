import { useCallback, useState } from "react";

export type AuthTab = "login" | "signup";

export const useAuthTabs = (initialTab: AuthTab = "login") => {
  const [activeTab, setActiveTab] = useState<AuthTab>(initialTab);

  const selectLogin = useCallback(() => {
    setActiveTab("login");
  }, []);

  const selectSignup = useCallback(() => {
    setActiveTab("signup");
  }, []);

  return { activeTab, selectLogin, selectSignup };
};
