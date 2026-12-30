import type { Metadata } from "next";
import SignupForm from "./SignupForm";

export const metadata: Metadata = {
  title: "Sign Up | Brāv",
};

export default function SignupPage() {
  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <span className="text-brav-teal-ink text-xs font-bold tracking-widest uppercase">Brāv</span>
        <h1 className="text-2xl font-extrabold text-brav-text uppercase tracking-wide mt-1">
          Create an Account
        </h1>
        <p className="text-brav-muted text-sm mt-2">
          Join the Brāv community — resolve conflicts, build peace.
        </p>
      </div>

      <div className="bg-white border border-brav-sand-mid p-8">
        <SignupForm />
      </div>

      <p className="text-center text-brav-muted text-sm mt-6">
        Already have an account?{" "}
        <a href="/login" className="text-brav-teal-ink font-semibold hover:underline">
          Sign in
        </a>
      </p>
    </div>
  );
}
