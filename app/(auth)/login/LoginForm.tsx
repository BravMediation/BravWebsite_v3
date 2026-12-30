"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { SERVICE_ERROR } from "@/lib/messages";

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
      // Anything other than CredentialsSignin means the check itself failed (e.g. database down)
      setError(result.error === "CredentialsSignin" ? "Invalid email or password." : SERVICE_ERROR);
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
        <label className="text-brav-text text-xs font-bold uppercase tracking-widest">
          Email
        </label>
        <input
          name="email"
          type="email"
          placeholder="jane@example.com"
          required
          className="border border-brav-sand-mid bg-brav-sand px-4 py-3 text-sm text-brav-text placeholder-brav-muted focus:outline-none focus:border-brav-teal transition-colors"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label className="text-brav-text text-xs font-bold uppercase tracking-widest">
            Password
          </label>
          <a href="/reset-password" className="text-brav-teal-ink text-xs hover:underline">
            Forgot password?
          </a>
        </div>
        <input
          name="password"
          type="password"
          placeholder="Your password"
          required
          className="border border-brav-sand-mid bg-brav-sand px-4 py-3 text-sm text-brav-text placeholder-brav-muted focus:outline-none focus:border-brav-teal transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-2 px-8 py-3 bg-brav-teal text-brav-on-teal text-sm font-bold uppercase tracking-widest hover:bg-brav-teal-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {pending ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
}
