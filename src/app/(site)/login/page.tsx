import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth-forms";
import { getCurrentUser, homeFor } from "@/lib/auth";
import { safeNextPath } from "@/lib/format";

export const metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const user = await getCurrentUser();
  const sp = await searchParams;
  if (user) redirect(safeNextPath(sp.next ?? "", homeFor(user.role.name)));
  return (
    <article className="section">
      <div className="wrap grid-2">
        <LoginForm next={sp.next ?? ""} />
        <aside className="card login-card">
          <h2>Desk logins</h2>
          <p className="fine">Seeded accounts for this household desk. Change them before any shared deployment.</p>
          <dl>
            <div>
              <dt>Administrator</dt>
              <dd>admin@stepcheck.test / Admin12345!</dd>
            </div>
            <div>
              <dt>Staff</dt>
              <dd>staff@stepcheck.test / Staff12345!</dd>
            </div>
            <div>
              <dt>Household user</dt>
              <dd>user@stepcheck.test / User12345!</dd>
            </div>
          </dl>
        </aside>
      </div>
    </article>
  );
}
