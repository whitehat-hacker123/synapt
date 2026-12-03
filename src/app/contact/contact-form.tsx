"use client";

import { useActionState } from "react";
import { CircleCheck } from "lucide-react";
import { submitContact, type ContactState } from "./actions";

const initial: ContactState = { ok: false, values: {}, errors: {} };

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Work email", type: "email", autoComplete: "email" },
  { name: "company", label: "Company name", type: "text", autoComplete: "organization" },
] as const;

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);

  if (state.ok) {
    return (
      <div role="status" className="rounded-sm border-2 border-done bg-panel p-8">
        <CircleCheck className="text-done" size={32} aria-hidden="true" />
        <p className="mt-4 text-2xl font-bold">Input received</p>
        <p className="mt-2 text-muted">This is a demo site, so nothing was sent or stored.</p>
      </div>
    );
  }

  const error = (name: keyof ContactState["errors"]) =>
    state.errors[name] && (
      <span id={`${name}-error`} className="mt-1.5 block text-sm text-fail">
        {state.errors[name]}
      </span>
    );
  const aria = (name: keyof ContactState["errors"]) => ({
    "aria-invalid": Boolean(state.errors[name]),
    "aria-describedby": state.errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form action={action} noValidate className="rounded-sm border border-line bg-panel p-6 sm:p-8">
      {/* Lock the fields while submitting so typed input is not lost. */}
      <fieldset disabled={pending} className="space-y-5">
        {fields.map((field) => (
          <label key={field.name} className="block text-sm font-medium">
            {field.label}
            <input
              className="field"
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              defaultValue={state.values[field.name]}
              required
              {...aria(field.name)}
            />
            {error(field.name)}
          </label>
        ))}
        <label className="block text-sm font-medium">
          Task to automate
          <textarea className="field" name="message" rows={5} defaultValue={state.values.message} required {...aria("message")} />
          {error("message")}
        </label>
        <button type="submit" className="btn btn-solid w-full" disabled={pending}>
          {pending ? "Checking" : "Send message"}
        </button>
        <p className="text-xs text-muted">Demo form. Nothing you enter is sent or stored.</p>
      </fieldset>
    </form>
  );
}
