"use client";
import { useActionState } from "react";
import { requestLink } from "@/app/mentoring/actions";
import { inputClass } from "./ui";

export default function LoginForm({ expired }: { expired: boolean }) {
  const [state, action, pending] = useActionState(requestLink, null);
  return (
    <div className="container-x max-w-lg py-16 sm:py-24">
      <h1 className="text-4xl font-bold">Mentor sign-in</h1>
      {state?.sent ? (
        <p role="status" className="mt-4 text-lg text-ink-soft">
          If that address belongs to a mentor, a sign-in link is on its way. Open it in this same browser.
        </p>
      ) : (
        <form action={action} className="mt-6">
          {expired && !state && <p role="alert" className="mb-4 font-medium text-red-700">That link expired or was already used. Request a new one.</p>}
          <label className="block font-semibold" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required className={`${inputClass} mt-1.5 w-full`} />
          {state?.error && <p role="alert" className="mt-2 font-medium text-red-700">{state.error}</p>}
          <button className="btn-primary mt-4 w-full" disabled={pending}>{pending ? "Sending" : "Email me a sign-in link"}</button>
        </form>
      )}
    </div>
  );
}
