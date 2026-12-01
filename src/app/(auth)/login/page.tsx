import { AuthForm } from "../_components/AuthForm";

export const metadata = { title: "로그인 | UPCHESS" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  return <AuthForm mode="login" registered={params.registered === "1"} />;
}
