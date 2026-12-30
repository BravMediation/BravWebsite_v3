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

  const inputClass = "border border-brav-sand-mid bg-brav-sand px-4 py-3 text-sm text-brav-text placeholder-brav-muted focus:outline-none focus:border-brav-teal transition-colors";
  const labelClass = "text-brav-text text-xs font-bold uppercase tracking-widest";

  return (
    <form action={action} className="flex flex-col gap-4">
      {state.formError && (
        <div role="alert" className="bg-red-50 border border-red-200 px-4 py-3 text-red-600 text-sm">
          {state.formError}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>First Name</label>
          <input name="firstName" type="text" placeholder="Jane" required className={inputClass} />
          <FieldError errors={state.errors} field="firstName" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Last Name</label>
          <input name="lastName" type="text" placeholder="Doe" required className={inputClass} />
          <FieldError errors={state.errors} field="lastName" />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className={labelClass}>Username</label>
        <input name="username" type="text" placeholder="jane_doe" required className={inputClass} />
        <FieldError errors={state.errors} field="username" />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className={labelClass}>Email</label>
        <input name="email" type="email" placeholder="jane@example.com" required className={inputClass} />
        <FieldError errors={state.errors} field="email" />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className={labelClass}>Password</label>
        <input name="password" type="password" placeholder="Min. 8 characters" required className={inputClass} />
        <FieldError errors={state.errors} field="password" />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className={labelClass}>Confirm Password</label>
        <input name="confirmPassword" type="password" placeholder="Repeat password" required className={inputClass} />
        <FieldError errors={state.errors} field="confirmPassword" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-2 px-8 py-3 bg-brav-teal text-brav-on-teal text-sm font-bold uppercase tracking-widest hover:bg-brav-teal-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {pending ? "Creating Account..." : "Create Account"}
      </button>
    </form>
  );
}
