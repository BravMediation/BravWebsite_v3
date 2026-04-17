"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginForm({ callbackUrl }: { callbackUrl?: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);

    const form = new FormData(e.currentTarget);
    const result = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    });

    setPending(false);

    if (result?.error) {
      setError("Invalid email or password.");
    } else {
      router.push(callbackUrl ?? "/");
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && (
        <div className="bg-red-50 border border-red-200 px-4 py-3 text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label className="text-[#0F1F35] text-xs font-bold uppercase tracking-widest">
          Email
        </label>
        <input
          name="email"
          type="email"
          placeholder="jane@example.com"
          required
          className="border border-[#EDE8E1] bg-[#F6F2ED] px-4 py-3 text-sm text-[#0F1F35] placeholder-[#94A3B8] focus:outline-none focus:border-[#2AADA0] transition-colors"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[#0F1F35] text-xs font-bold uppercase tracking-widest">
            Password
          </label>
          <a href="/reset-password" className="text-[#2AADA0] text-xs hover:underline">
            Forgot password?
          </a>
        </div>
        <input
          name="password"
          type="password"
          placeholder="Your password"
          required
          className="border border-[#EDE8E1] bg-[#F6F2ED] px-4 py-3 text-sm text-[#0F1F35] placeholder-[#94A3B8] focus:outline-none focus:border-[#2AADA0] transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-2 px-8 py-3 bg-[#2AADA0] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1D9E75] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {pending ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
}
