import LoginForm from "@/app/ui/login-form";
import Link from "next/link";
import { checkSession } from "@/app/lib/dal";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const session = await checkSession();

  // If user is already logged in, redirect to dashboard
  if (session) {
    redirect("/dashboard");
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="w-full max-w-md space-y-8 rounded-lg bg-white p-8 shadow-lg dark:bg-zinc-900">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-black dark:text-zinc-50">
            Sign In
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Enter your credentials to access your account
          </p>
        </div>

        <LoginForm />

        <div className="text-center text-sm text-zinc-600 dark:text-zinc-400">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-medium text-zinc-950 hover:underline dark:text-zinc-50"
          >
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
