"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { submitRegistration } from "@/app/register/actions";
import {
  dietaryOptions,
  initialState,
  maxLength,
  roles,
  type FieldName,
  type TextField,
} from "@/lib/registration";

const labels: Record<FieldName, string> = {
  fullName: "Full name, as in your passport",
  email: "Email address",
  phone: "Phone or WhatsApp number",
  country: "Country or territory",
  entity: "AIESEC entity",
  role: "Your role",
  dietary: "Dietary preference",
  dietaryNotes: "Allergies or other food notes",
  accessNotes: "Accessibility or medical needs",
  emergencyName: "Contact name",
  emergencyPhone: "Contact phone number",
  needsInvitation: "Invitation letter",
  consent: "Consent",
};

const control = "field";
const legend = "mb-6 flex w-full items-baseline gap-4 border-t border-ocean-900/15 pt-8 text-3xl font-semibold sm:text-4xl";
const step = (n: number) => (
  <span aria-hidden="true" className="numeral text-lg text-coral-500">
    {String(n).padStart(2, "0")}
  </span>
);

export function RegistrationForm() {
  const [state, action, pending] = useActionState(submitRegistration, initialState);
  const summary = useRef<HTMLDivElement>(null);
  // Listed in the order the fields appear on the page
  const errorList = (Object.keys(labels) as FieldName[]).flatMap((name) => {
    const text = state.errors[name];
    return text ? [[name, text] as const] : [];
  });
  const hasProblem = errorList.length > 0 || state.message !== null;

  useEffect(() => {
    if (hasProblem) summary.current?.focus();
  }, [state, hasProblem]);

  function describe(name: FieldName, hint?: string) {
    const ids = [hint && `${name}-hint`, state.errors[name] && `${name}-error`].filter(Boolean).join(" ");
    return {
      id: name,
      name,
      "aria-invalid": state.errors[name] ? true : undefined,
      "aria-describedby": ids || undefined,
    };
  }

  const error = (name: FieldName) =>
    state.errors[name] && (
      <p id={`${name}-error`} className="mt-2 font-semibold text-lotus-700">
        {state.errors[name]}
      </p>
    );

  /** A labelled text input with its hint and error. */
  function input(
    name: TextField,
    { hint, optional, ...props }: { hint?: string; optional?: boolean } & React.InputHTMLAttributes<HTMLInputElement> = {},
  ) {
    return (
      <div>
        <label htmlFor={name} className="font-semibold">
          {labels[name]}
          {optional && <span className="font-normal text-ink-soft"> (optional)</span>}
        </label>
        <input {...props} {...describe(name, hint)} required={!optional} maxLength={maxLength[name]} className={control} />
        {hint && (
          <p id={`${name}-hint`} className="mt-1.5 text-sm text-ink-soft">
            {hint}
          </p>
        )}
        {error(name)}
      </div>
    );
  }

  function select(name: "role" | "dietary", options: readonly string[], placeholder: string) {
    return (
      <div>
        <label htmlFor={name} className="font-semibold">
          {labels[name]}
        </label>
        <select {...describe(name)} required defaultValue="" className={control}>
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        {error(name)}
      </div>
    );
  }

  return (
    <form
      action={action}
      noValidate
      className="space-y-14"
      onSubmit={(e) => {
        // Submitting this way keeps what was typed when the server reports a problem.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
    >
      {hasProblem && (
        <div ref={summary} tabIndex={-1} role="alert" className="border-l-4 border-lotus-600 bg-lotus-100 p-6">
          <p className="text-lg font-semibold">{state.message ?? "Check these details and try again"}</p>
          {errorList.length > 0 && (
            <ul className="mt-2">
              {errorList.map(([name, text]) => (
                <li key={name}>
                  <a href={`#${name}`} className="inline-flex min-h-11 items-center underline">
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <fieldset className="space-y-5">
        <legend className={legend}>
          {step(1)}
          About you
        </legend>
        {input("fullName", { autoComplete: "name" })}
        <div className="grid gap-5 sm:grid-cols-2">
          {input("email", { type: "email", autoComplete: "email" })}
          {input("phone", { type: "tel", autoComplete: "tel", hint: "Include the country code" })}
        </div>
        {input("country", { autoComplete: "country-name" })}
      </fieldset>

      <fieldset className="space-y-5">
        <legend className={legend}>
          {step(2)}
          Your AIESEC role
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          {input("entity", { hint: "For example, AIESEC in Sri Lanka" })}
          {select("role", roles, "Choose a role")}
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className={legend}>
          {step(3)}
          Your stay
        </legend>
        {select("dietary", dietaryOptions, "Choose a preference")}
        {input("dietaryNotes", { optional: true })}
        {input("accessNotes", { optional: true, hint: "Only share what the organisers need to plan for you" })}
        <label className="flex min-h-11 cursor-pointer items-start gap-3">
          <input type="checkbox" name="needsInvitation" id="needsInvitation" className="mt-0.5 size-5 shrink-0 accent-lotus-600" />
          <span>I need an invitation letter for my visa. The team will contact me for passport details.</span>
        </label>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className={legend}>
          {step(4)}
          Emergency contact
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          {input("emergencyName")}
          {input("emergencyPhone", { type: "tel", hint: "Include the country code" })}
        </div>
      </fieldset>

      {/* Left empty by people; see the server action */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex min-h-11 cursor-pointer items-start gap-3">
          <input type="checkbox" {...describe("consent")} required className="mt-0.5 size-5 shrink-0 accent-lotus-600" />
          <span>
            I agree that AIESEC in Sri Lanka may use these details to organise PEARL 2027, and I have permission to share
            my emergency contact.
          </span>
        </label>
        {error("consent")}
        <button type="submit" disabled={pending} className="btn btn-primary btn-lg mt-8 w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto">
          {pending ? "Saving your details" : "Continue to payment"}
        </button>
      </div>
    </form>
  );
}
