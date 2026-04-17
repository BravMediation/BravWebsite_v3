import type { Metadata } from "next";
import SignupForm from "./SignupForm";

export const metadata: Metadata = {
  title: "Sign Up | Brāv",
};

export default function SignupPage() {
  return (
    <div className="w-full max-w-md">
      {/* Logo / Brand */}
      <div className="text-center mb-8">
        <span className="text-[#2AADA0] text-xs font-bold tracking-widest uppercase">Brāv</span>
        <h1 className="text-2xl font-extrabold text-[#0F1F35] uppercase tracking-wide mt-1">
          Create an Account
        </h1>
        <p className="text-[#64748B] text-sm mt-2">
          Join the Brāv community — resolve conflicts, build peace.
        </p>
      </div>

      <div className="bg-white border border-[#EDE8E1] p-8">
        <SignupForm />
      </div>

      <p className="text-center text-[#64748B] text-sm mt-6">
        Already have an account?{" "}
        <a href="/login" className="text-[#2AADA0] font-semibold hover:underline">
          Sign in
        </a>
      </p>
    </div>
  );
}
