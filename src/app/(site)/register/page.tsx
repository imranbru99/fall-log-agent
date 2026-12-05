import Link from "next/link";
import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/auth-forms";
import { getCurrentUser, homeFor } from "@/lib/auth";

export const metadata = { title: "Register" };

export default async function RegisterPage() {
  const user = await getCurrentUser();
  if (user) redirect(homeFor(user.role.name));
  return (
    <article className="section">
      <div className="wrap grid-2">
        <RegisterForm />
        <aside className="card">
          <h2>A home account</h2>
          <p>Registration creates a USER. You can log your own falls and read your own lists. You cannot open the admin desk.</p>
          <p>
            Already have an account? <Link href="/login">Log in</Link>
          </p>
        </aside>
      </div>
    </article>
  );
}
