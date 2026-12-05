"use client";

import { useActionState } from "react";
import { loginAction, registerAction } from "@/server/auth-actions";
import type { ActionState } from "@/lib/notices";
import { SubmitButton } from "@/components/submit-button";

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState(loginAction, {} as ActionState);
  return (
    <form action={action} className="form card">
      <h2>Log in</h2>
      {state.error ? (
        <p className="alert" role="alert">
          {state.error}
        </p>
      ) : null}
      <input type="hidden" name="next" value={next} />
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      <SubmitButton>Log in</SubmitButton>
    </form>
  );
}

export function RegisterForm() {
  const [state, action] = useActionState(registerAction, {} as ActionState);
  return (
    <form action={action} className="form card">
      <h2>Create a home account</h2>
      {state.error ? (
        <p className="alert" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.ok ? <p className="note">{state.ok}</p> : null}
      <div className="honeypot" aria-hidden="true">
        <label>
          Website
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Household name
        <input name="household" autoComplete="organization" />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" required />
      </label>
      <label>
        Confirm password
        <input name="confirm" type="password" autoComplete="new-password" required />
      </label>
      <p className="fine">Use at least 8 characters with a letter and a number.</p>
      <SubmitButton>Create account</SubmitButton>
    </form>
  );
}
