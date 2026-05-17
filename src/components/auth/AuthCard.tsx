import Button from "@/components/reusables/Button";
import InputField from "@/components/reusables/InputField";
import Tabs from "@/components/reusables/Tabs";
import { useCallback, type FormEvent } from "react";
import { useAuthForm } from "@/hooks/useAuthForm";
import { useAuthTabs, type AuthTab } from "@/hooks/useAuthTabs";
import styles from "./AuthCard.module.css";

const AUTH_TABS: { id: AuthTab; label: string }[] = [
  { id: "login", label: "LOG IN" },
  { id: "signup", label: "SIGN UP" },
];

const AuthCard = () => {
  const { activeTab, selectLogin, selectSignup } = useAuthTabs();
  const {
    form,
    isLoading,
    error,
    resetForm,
    updateField,
    toggleKeepAuthenticated,
    handleSubmit,
  } = useAuthForm(activeTab);

  const isLogin = activeTab === "login";

  const handleTabChange = useCallback(
    (tab: AuthTab) => {
      resetForm();
      if (tab === "login") {
        selectLogin();
        return;
      }
      selectSignup();
    },
    [resetForm, selectLogin, selectSignup],
  );

  const handleFormSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      void handleSubmit();
    },
    [handleSubmit],
  );

  const title = isLogin ? "Welcome Back" : "Create Account";
  const subtitle = isLogin
    ? "Access your frozen workspace"
    : "Join the frozen workspace";

  const cardClassName = [
    styles["auth-card"],
    isLogin ? styles["auth-card--login"] : styles["auth-card--signup"],
    "w-full max-w-md rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 shadow-xl",
  ].join(" ");

  return (
    <article className={cardClassName}>
      <Tabs tabs={AUTH_TABS} activeTab={activeTab} onTabChange={handleTabChange} />

      <header className="mt-8 mb-6">
        <h2 className={`${styles["auth-card__title"]} text-2xl font-bold`}>
          {title}
        </h2>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">{subtitle}</p>
      </header>

      <form className="flex flex-col gap-4" onSubmit={handleFormSubmit}>
        <div className={styles["auth-card__field-email"]}>
          <InputField
            id="auth-email"
            label="EMAIL OR USERNAME"
            placeholder="name@glacier.io"
            value={form.emailOrUsername}
            onChange={updateField("emailOrUsername")}
          />
        </div>

        <div className={styles["auth-card__field-password"]}>
          <InputField
            id="auth-password"
            label="PASSWORD"
            type="password"
            placeholder="•••••••"
            value={form.password}
            onChange={updateField("password")}
          />
        </div>

        {!isLogin ? (
          <div className={styles["auth-card__field-confirm"]}>
            <InputField
              id="auth-confirm-password"
              label="CONFIRM PASSWORD"
              type="password"
              placeholder="•••••••"
              value={form.confirmPassword}
              onChange={updateField("confirmPassword")}
            />
          </div>
        ) : null}

        <div
          className={`${styles["auth-card__actions"]} flex items-center justify-between gap-4 text-sm`}
        >
          <label className="flex min-h-11 cursor-pointer items-center gap-2 text-[var(--color-text-muted)]">
            <input
              type="checkbox"
              checked={form.keepAuthenticated}
              onChange={toggleKeepAuthenticated}
              className="h-4 w-4 accent-[var(--color-accent)]"
            />
            Keep me authenticated
          </label>
          {isLogin ? (
            <button
              type="button"
              className="min-h-11 cursor-pointer text-[var(--color-accent)] hover:underline"
            >
              Forgot?
            </button>
          ) : null}
        </div>

        {error ? (
          <p className="text-sm text-red-400" role="alert">
            {error}
          </p>
        ) : null}

        <Button
          text={isLoading ? "PLEASE WAIT..." : "CONTINUE"}
          type="submit"
          disabled={isLoading}
        />
      </form>

      <div className="my-8 flex items-center gap-4">
        <span className="h-px flex-1 bg-[var(--color-border)]" />
        <span className="text-xs tracking-wider text-[var(--color-text-muted)]">
          OR CONNECT WITH
        </span>
        <span className="h-px flex-1 bg-[var(--color-border)]" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          className="min-h-11 cursor-pointer rounded-lg border border-[var(--color-border)] bg-transparent text-sm font-medium transition-colors hover:border-[var(--color-accent)]"
        >
          Google
        </button>
        <button
          type="button"
          className="min-h-11 cursor-pointer rounded-lg border border-[var(--color-border)] bg-transparent text-sm font-medium transition-colors hover:border-[var(--color-accent)]"
        >
          Apple
        </button>
      </div>
    </article>
  );
};

export default AuthCard;
