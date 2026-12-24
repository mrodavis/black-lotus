"use client";
import { useActionState } from "react";
import { finishSignIn, requestLink } from "@/app/mentoring/actions";
import { T } from "@/lib/i18n";
import { inputClass } from "./ui";

export default function LoginForm({ expired, token }: { expired: boolean; token?: string }) {
  const [state, action, pending] = useActionState(requestLink, null);
  return (
    <div className="container-x max-w-lg py-16 sm:py-24">
      <h1 className="text-4xl font-bold"><T en="Mentoring sign-in" es="Acceso a mentoría" /></h1>
      {token ? (
        <form action={finishSignIn} className="mt-4">
          <input type="hidden" name="token" value={token} />
          <p className="text-lg text-ink-soft"><T en="Your link works. One more tap and you're in." es="Tu enlace funciona. Un toque más y entras." /></p>
          <button className="btn-primary mt-5 w-full"><T en="Sign in" es="Entrar" /></button>
        </form>
      ) : state?.sent ? (
        <p role="status" className="mt-4 text-lg text-ink-soft">
          <T
            en="If that email is set up for mentoring, a sign-in link is on its way. Check spam too. The link works on any phone or computer."
            es="Si ese correo está registrado para mentoría, el enlace de acceso va en camino. Revisa también el correo no deseado. El enlace funciona en cualquier teléfono o computadora."
          />
        </p>
      ) : (
        <form action={action} className="mt-6">
          {expired && !state && <p role="alert" className="mb-4 font-medium text-red-700"><T en="That link expired or was already used. Request a new one." es="Ese enlace venció o ya se usó. Pide uno nuevo." /></p>}
          <label className="block font-semibold" htmlFor="email"><T en="Email" es="Correo electrónico" /></label>
          <input id="email" name="email" type="email" autoComplete="email" required className={`${inputClass} mt-1.5 w-full`} />
          {state?.error && <p role="alert" className="mt-2 font-medium text-red-700">{state.error}</p>}
          <button className="btn-primary mt-4 w-full" disabled={pending}>{pending ? <T en="Sending" es="Enviando" /> : <T en="Email me a sign-in link" es="Envíame un enlace de acceso" />}</button>
        </form>
      )}
    </div>
  );
}
