import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Sign In | Brāv",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ registered?: string; error?: string; callbackUrl?: string }>;
}) {
  const { registered, callbackUrl } = await searchParams;

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <span className="text-brav-teal-ink text-xs font-bold tracking-widest uppercase">Brāv</span>
        <h1 className="text-2xl font-extrabold text-brav-text uppercase tracking-wide mt-1">
          Welcome Back
        </h1>
        <p className="text-brav-muted text-sm mt-2">
          Sign in to your Brāv account.
        </p>
      </div>

      {registered && (
        <div className="bg-brav-teal/10 border border-brav-teal/30 px-4 py-3 mb-6 text-brav-teal-ink text-sm font-semibold">
          Account created! You can now sign in.
        </div>
      )}

      <div className="bg-white border border-brav-sand-mid p-8">
        <LoginForm callbackUrl={callbackUrl} />
      </div>

      <p className="text-center text-brav-muted text-sm mt-6">
        Don&apos;t have an account?{" "}
        <a href="/signup" className="text-brav-teal-ink font-semibold hover:underline">
          Sign up
        </a>
      </p>
    </div>
  );
}
