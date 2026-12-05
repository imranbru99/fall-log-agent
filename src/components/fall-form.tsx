"use client";

import { useState } from "react";
import { useActionState } from "react";
import { CLEAR_LINE, FIX_LINE, HOME_ITEMS } from "@/lib/constants";
import { jobResultText, namedNos } from "@/lib/gap";
import type { ActionState } from "@/lib/notices";
import { SubmitButton } from "@/components/submit-button";

type Person = { id: string; name: string };
type Initial = {
  id?: string;
  date: string;
  room: string;
  note: string;
  authorId?: string;
  rugSecured: boolean | null;
  lightWorking: boolean | null;
  railPresent: boolean | null;
};

export function FallForm({
  action,
  initial,
  people,
}: {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  initial: Initial;
  people?: Person[];
}) {
  const [state, formAction] = useActionState(action, {} as ActionState);
  const [answers, setAnswers] = useState({
    rugSecured: initial.rugSecured,
    lightWorking: initial.lightWorking,
    railPresent: initial.railPresent,
  });
  const ready = answers.rugSecured !== null && answers.lightWorking !== null && answers.railPresent !== null;
  const preview = ready
    ? jobResultText(
        namedNos({
          rugSecured: Boolean(answers.rugSecured),
          lightWorking: Boolean(answers.lightWorking),
          railPresent: Boolean(answers.railPresent),
        }),
      )
    : "Answer all three. HOME_GAP files the list after you save, when gapEnabled is on.";

  return (
    <form action={formAction} className="form">
      {state.error ? (
        <p className="alert" role="alert">
          {state.error}
        </p>
      ) : null}
      {initial.id ? <input type="hidden" name="id" value={initial.id} /> : null}
      <label>
        Date
        <input type="date" name="occurredOn" required defaultValue={initial.date} />
      </label>
      <label>
        Room word
        <input name="room" required defaultValue={initial.room} placeholder="hall" autoComplete="off" maxLength={24} />
      </label>
      {people && people.length > 0 ? (
        <label>
          Person
          <select name="authorId" defaultValue={initial.authorId ?? people[0]?.id}>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      {HOME_ITEMS.map((item) => (
        <fieldset key={item.field}>
          <legend>{item.label}</legend>
          <p className="fine">{item.prompt}</p>
          <div className="choices">
            {(["yes", "no"] as const).map((value) => {
              const current = answers[item.field];
              const checked = current === null ? false : (value === "yes") === current;
              return (
                <label className="choice" key={value}>
                  <input
                    type="radio"
                    name={item.field}
                    value={value}
                    required
                    checked={checked}
                    onChange={() => setAnswers((prev) => ({ ...prev, [item.field]: value === "yes" }))}
                  />
                  {value === "yes" ? "Yes" : "No"}
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}
      <label>
        Note for you
        <textarea name="note" defaultValue={initial.note} maxLength={400} placeholder="What you remember. The job does not read this." />
      </label>
      <aside className="card">
        <p className="kicker">What HOME_GAP will file</p>
        <p>{preview}</p>
        <p className="fine">
          A no is named rug, light, or rail. The job then files “{FIX_LINE}” All yes files “{CLEAR_LINE}”
        </p>
      </aside>
      <SubmitButton>{initial.id ? "Save fall" : "Log fall"}</SubmitButton>
    </form>
  );
}
