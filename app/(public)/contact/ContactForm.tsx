"use client";

import { useActionState, type ReactNode } from "react";
import { sendContactMessage, type ContactState } from "@/lib/actions/contact";
import { contactTopicKeys, contactTopics } from "@/lib/content/contactTopics";

const initial: ContactState = {};

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="field-label">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="text-red-700 text-sm">{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendContactMessage, initial);
  const { errors, values } = state;

  if (state.success) {
    return (
      <div role="status">
        <h2 className="type-title mb-2">Thanks, we got your message.</h2>
        <p className="type-body">We&apos;ll reply to the email address you gave us.</p>
      </div>
    );
  }

  const field = (id: "name" | "email" | "topic" | "message") => ({
    id,
    name: id,
    required: true,
    defaultValue: values?.[id] ?? "",
    "aria-invalid": Boolean(errors?.[id]),
    "aria-describedby": errors?.[id] ? `${id}-error` : undefined,
    className: "field",
  });

  return (
    <>
      <h2 className="type-title mb-6">Send a message</h2>
      <form action={action} className="flex flex-col gap-5">
        {state.formError && (
          <div role="alert" className="bg-red-50 border border-red-200 px-4 py-3 text-red-700 text-sm">
            {state.formError}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field id="name" label="Name" error={errors?.name?.[0]}>
            <input {...field("name")} type="text" autoComplete="name" maxLength={100} placeholder="Your full name" />
          </Field>
          <Field id="email" label="Email" error={errors?.email?.[0]}>
            <input {...field("email")} type="email" autoComplete="email" maxLength={254} placeholder="your@email.com" />
          </Field>
        </div>

        <Field id="topic" label="Topic" error={errors?.topic?.[0]}>
          {/* The key makes the select pick up the returned value after an error */}
          <select key={values?.topic ?? ""} {...field("topic")}>
            <option value="" disabled>Select a topic</option>
            {contactTopicKeys.map((key) => (
              <option key={key} value={key}>{contactTopics[key]}</option>
            ))}
          </select>
        </Field>

        <Field id="message" label="Message" error={errors?.message?.[0]}>
          <textarea {...field("message")} rows={6} maxLength={5000} placeholder="Tell us how we can help..." />
        </Field>

        {/* Spam trap: hidden from people, tempting to bots */}
        <div aria-hidden className="absolute -left-[9999px]">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <p className="text-brav-muted text-sm">We typically respond within 1–2 business days.</p>
          <button type="submit" disabled={pending} className="btn btn-primary shrink-0 disabled:opacity-60 disabled:cursor-not-allowed">
            {pending ? "Sending..." : "Send Message"}
          </button>
        </div>
      </form>
    </>
  );
}
