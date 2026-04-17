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
      {/* Brand */}
      <div className="text-center mb-8">
        <span className="text-[#2AADA0] text-xs font-bold tracking-widest uppercase">Brāv</span>
        <h1 className="text-2xl font-extrabold text-[#0F1F35] uppercase tracking-wide mt-1">
          Welcome Back
        </h1>
        <p className="text-[#64748B] text-sm mt-2">
          Sign in to your Brāv account.
        </p>
      </div>

      {registered && (
        <div className="bg-[#2AADA0]/10 border border-[#2AADA0]/30 px-4 py-3 mb-6 text-[#2AADA0] text-sm font-semibold">
          Account created! You can now sign in.
        </div>
      )}

      <div className="bg-white border border-[#EDE8E1] p-8">
        <LoginForm callbackUrl={callbackUrl} />
      </div>

      <p className="text-center text-[#64748B] text-sm mt-6">
        Don&apos;t have an account?{" "}
        <a href="/signup" className="text-[#2AADA0] font-semibold hover:underline">
          Sign up
        </a>
      </p>
    </div>
  );
}
