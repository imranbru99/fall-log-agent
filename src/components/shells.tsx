import Link from "next/link";
import { logoutAction } from "@/server/auth-actions";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";

const publicLinks = [
  ["Home", "/"],
  ["Home list", "/home-list"],
  ["How it works", "/how-it-works"],
  ["Features", "/features"],
  ["Pricing", "/pricing"],
  ["Blog", "/blog"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
];

const deskLinks = [
  ["Dashboard", "/desk"],
  ["Falls", "/desk/falls"],
  ["Checklists", "/desk/checklists"],
  ["Gaps", "/desk/gaps"],
  ["Calendar", "/desk/calendar"],
  ["Export", "/desk/export"],
  ["Guide", "/desk/guide"],
  ["Notifications", "/desk/notifications"],
  ["Profile", "/desk/profile"],
  ["Settings", "/desk/settings"],
];

const adminLinks = [
  ["Metrics", "/admin"],
  ["Falls", "/admin/falls"],
  ["Gaps", "/admin/gaps"],
  ["Users", "/admin/users"],
  ["Roles", "/admin/roles"],
  ["Permissions", "/admin/permissions"],
  ["Audit", "/admin/audit"],
  ["Jobs", "/admin/jobs"],
  ["Notices", "/admin/notifications"],
  ["Settings", "/admin/settings"],
  ["Blog", "/admin/blog"],
  ["Contacts", "/admin/contacts"],
  ["Testimonials", "/admin/testimonials"],
  ["Pricing", "/admin/pricing"],
  ["Media", "/admin/media"],
  ["Desk", "/desk"],
];

function Brand({ name, href }: { name: string; href: string }) {
  return (
    <Link className="brand" href={href}>
      <span className="mark-box" aria-hidden="true">
        ✓
      </span>
      {name}
    </Link>
  );
}

export function SiteHeader({
  name,
  signedIn,
  home,
}: {
  name: string;
  signedIn: boolean;
  home: string;
}) {
  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <Brand name={name} href="/" />
        <nav className="nav" aria-label="Public">
          {publicLinks.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="cluster">
          <ThemeToggle />
          {signedIn ? (
            <Link className="btn btn-moss" href={home}>
              Open desk
            </Link>
          ) : (
            <>
              <Link href="/login">Log in</Link>
              <Link className="btn" href="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ email }: { email: string }) {
  return (
    <footer className="footer">
      <div className="wrap stack">
        <div className="cluster">
          <Link href="/about">About</Link>
          <Link href="/rooms">Rooms</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/accessibility">Accessibility</Link>
          <Link href="/server-error">Server error</Link>
        </div>
        <p>
          {site.name} keeps a home list. It does not compute a clinical fall-risk score and it does not diagnose.{" "}
          <a href={`mailto:${email}`}>{email}</a>
        </p>
      </div>
    </footer>
  );
}

export function AppShell({
  area,
  productName,
  user,
  unread,
  children,
}: {
  area: "desk" | "admin";
  productName: string;
  user: { name: string; role: { name: string } };
  unread: number;
  children: React.ReactNode;
}) {
  const links = area === "desk" ? deskLinks : adminLinks;
  return (
    <div>
      <header className="appbar">
        <div className="wrap">
          <div className="appbar-inner">
            <Brand name={productName} href={area === "desk" ? "/desk" : "/admin"} />
            <p className="fine">
              {user.name} · {user.role.name}
              {area === "desk" && unread > 0 ? ` · ${unread} unread` : ""}
            </p>
            <div className="cluster">
              {area === "desk" && user.role.name !== "USER" ? (
                <Link className="btn btn-ghost" href="/admin">
                  Admin
                </Link>
              ) : null}
              {area === "admin" ? (
                <Link className="btn btn-ghost" href="/desk">
                  Desk
                </Link>
              ) : null}
              <ThemeToggle />
              <form action={logoutAction}>
                <button className="btn btn-ghost" type="submit">
                  Log out
                </button>
              </form>
            </div>
          </div>
          <nav className="subnav" aria-label={area === "desk" ? "Desk" : "Admin"}>
            {links.map(([label, href]) => (
              <Link key={href} href={href}>
                {label === "Notifications" && unread > 0 ? `Notifications (${unread})` : label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" className="section">
        <div className="wrap stack">{children}</div>
      </main>
    </div>
  );
}
