import { AuthForm } from "../_components/AuthForm";

export const metadata = { title: "회원가입 | UPCHESS" };

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
