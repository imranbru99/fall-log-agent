"use client";

import { useActionState } from "react";
import type { ActionState } from "@/lib/notices";

export function BoundForm({
  action,
  children,
  className = "form",
}: {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  children: React.ReactNode;
  className?: string;
}) {
  const [state, formAction] = useActionState(action, {} as ActionState);
  return (
    <form action={formAction} className={className}>
      {state.error ? (
        <p className="alert" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.ok ? <p className="note">{state.ok}</p> : null}
      {children}
    </form>
  );
}
