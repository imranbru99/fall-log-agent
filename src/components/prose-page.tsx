export function ProsePage({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: string;
  lede?: string;
  children: React.ReactNode;
}) {
  return (
    <article className="section">
      <div className="wrap narrow">
        <header className="page-header">
          <p className="kicker">{kicker}</p>
          <h1>{title}</h1>
          {lede ? <p className="lede">{lede}</p> : null}
        </header>
        <div className="prose">{children}</div>
      </div>
    </article>
  );
}
