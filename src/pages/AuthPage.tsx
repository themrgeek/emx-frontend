import AuthCard from "@/components/auth/AuthCard";
import styles from "./AuthPage.module.css";

const AuthPage = () => {
  return (
    <main
      className={`${styles["auth-page"]} flex min-h-screen items-center justify-center p-4`}
    >
      <AuthCard />
    </main>
  );
};

export default AuthPage;
