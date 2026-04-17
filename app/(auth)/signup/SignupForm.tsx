"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { signup, type SignupState } from "@/lib/actions/signup";

const initial: SignupState = {};

function FieldError({ errors, field }: { errors?: Partial<Record<string, string[]>>; field: string }) {
  const msgs = errors?.[field];
  if (!msgs?.length) return null;
  return <p className="text-red-500 text-xs mt-1">{msgs[0]}</p>;
}

export default function SignupForm() {
  const [state, action, pending] = useActionState(signup, initial);
  const router = useRouter();

  useEffect(() => {
    if (state.success) {
      router.push("/login?registered=1");
    }
  }, [state.success, router]);

  return (
    <form action={action} className="flex flex-col gap-4">
      {/* Name row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[#0F1F35] text-xs font-bold uppercase tracking-widest">
            First Name
          </label>
          <input
            name="firstName"
            type="text"
            placeholder="Jane"
            required
            className="border border-[#EDE8E1] bg-[#F6F2ED] px-4 py-3 text-sm text-[#0F1F35] placeholder-[#94A3B8] focus:outline-none focus:border-[#2AADA0] transition-colors"
          />
          <FieldError errors={state.errors} field="firstName" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[#0F1F35] text-xs font-bold uppercase tracking-widest">
            Last Name
          </label>
          <input
            name="lastName"
            type="text"
            placeholder="Doe"
            required
            className="border border-[#EDE8E1] bg-[#F6F2ED] px-4 py-3 text-sm text-[#0F1F35] placeholder-[#94A3B8] focus:outline-none focus:border-[#2AADA0] transition-colors"
          />
          <FieldError errors={state.errors} field="lastName" />
        </div>
      </div>

      {/* Username */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[#0F1F35] text-xs font-bold uppercase tracking-widest">
          Username
        </label>
        <input
          name="username"
          type="text"
          placeholder="jane_doe"
          required
          className="border border-[#EDE8E1] bg-[#F6F2ED] px-4 py-3 text-sm text-[#0F1F35] placeholder-[#94A3B8] focus:outline-none focus:border-[#2AADA0] transition-colors"
        />
        <FieldError errors={state.errors} field="username" />
      </div>

      {/* Email */}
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
        <FieldError errors={state.errors} field="email" />
      </div>

      {/* Password */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[#0F1F35] text-xs font-bold uppercase tracking-widest">
          Password
        </label>
        <input
          name="password"
          type="password"
          placeholder="Min. 8 characters"
          required
          className="border border-[#EDE8E1] bg-[#F6F2ED] px-4 py-3 text-sm text-[#0F1F35] placeholder-[#94A3B8] focus:outline-none focus:border-[#2AADA0] transition-colors"
        />
        <FieldError errors={state.errors} field="password" />
      </div>

      {/* Confirm Password */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[#0F1F35] text-xs font-bold uppercase tracking-widest">
          Confirm Password
        </label>
        <input
          name="confirmPassword"
          type="password"
          placeholder="Repeat password"
          required
          className="border border-[#EDE8E1] bg-[#F6F2ED] px-4 py-3 text-sm text-[#0F1F35] placeholder-[#94A3B8] focus:outline-none focus:border-[#2AADA0] transition-colors"
        />
        <FieldError errors={state.errors} field="confirmPassword" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-2 px-8 py-3 bg-[#2AADA0] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1D9E75] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {pending ? "Creating Account..." : "Create Account"}
      </button>
    </form>
  );
}
