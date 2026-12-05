import Link from "next/link";
import { DISCLAIMER } from "@/lib/constants";
import { namedNos, type HomeAnswers } from "@/lib/gap";

export function PageHeader({
  kicker,
  title,
  lede,
  action,
}: {
  kicker: string;
  title: string;
  lede?: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="page-header">
      <div className="spread">
        <div className="stack">
          <p className="kicker">{kicker}</p>
          <h1>{title}</h1>
        </div>
        {action}
      </div>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

export function Stat({ value, label, moss = false }: { value: number | string; label: string; moss?: boolean }) {
  return (
    <article className="stat">
      <p className={moss ? "numeral moss" : "numeral"}>{value}</p>
      <h2>{label}</h2>
      <p className="fine">A count of records. Not a fall-risk score.</p>
    </article>
  );
}

export function Flash({ tone, text }: { tone: "good" | "bad"; text: string }) {
  return (
    <p className={tone === "bad" ? "alert" : "note"} role={tone === "bad" ? "alert" : "status"}>
      {text}
    </p>
  );
}

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <aside className="disclaimer">
      <p>{compact ? "Not a diagnosis and not a fall-risk score." : DISCLAIMER}</p>
    </aside>
  );
}

export function Empty({ title, body, href, label }: { title: string; body: string; href?: string; label?: string }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{body}</p>
      {href && label ? (
        <Link className="btn" href={href}>
          {label}
        </Link>
      ) : null}
    </div>
  );
}

export function CheckList({ answers }: { answers: HomeAnswers }) {
  const names = new Set(namedNos(answers));
  const rows = [
    { key: "rug", label: "Rug secured", yes: answers.rugSecured },
    { key: "light", label: "Light working", yes: answers.lightWorking },
    { key: "rail", label: "Rail present", yes: answers.railPresent },
  ];
  return (
    <ul className="check-list">
      {rows.map((row) => (
        <li key={row.key} className={row.yes ? "check yes" : "check no"}>
          <span className="stamp" aria-hidden="true">
            {row.yes ? "✓" : "–"}
          </span>
          <span>
            <strong>{row.label}</strong>
            <em>{row.yes ? "Yes" : "No"}</em>
          </span>
          {names.has(row.key) ? <b className="named">{row.key}</b> : <span className="fine">Not named</span>}
        </li>
      ))}
    </ul>
  );
}

export function GapWords({ named, filing, filed }: { named: string; filing: string; filed: boolean }) {
  const words = named
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  if (!filed) {
    return <p>HOME_GAP has not filed this list yet.</p>;
  }
  if (words.length === 0) {
    return <p className="display" style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>{filing}</p>;
  }
  return (
    <div className="stack">
      <ul className="name-list">
        {words.map((word) => (
          <li key={word}>{word}</li>
        ))}
      </ul>
      <p>{filing}</p>
    </div>
  );
}

export function DeleteForm({
  action,
  id,
  label,
  returnTo,
}: {
  action: (formData: FormData) => Promise<void>;
  id: string;
  label: string;
  returnTo?: string;
}) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      {returnTo ? <input type="hidden" name="returnTo" value={returnTo} /> : null}
      <button className="btn btn-danger" type="submit">
        {label}
      </button>
    </form>
  );
}
