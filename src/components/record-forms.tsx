"use client";

import { sendContactAction } from "@/server/contact-actions";
import { BoundForm } from "@/components/bound-form";
import { SubmitButton } from "@/components/submit-button";
import type { ActionState } from "@/lib/notices";

type Action = (prev: ActionState, formData: FormData) => Promise<ActionState>;

export function ContactForm() {
  return (
    <BoundForm action={sendContactAction}>
      <div className="honeypot" aria-hidden="true">
        <label>
          Website
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Phone
        <input name="phone" autoComplete="tel" />
      </label>
      <label>
        Subject
        <input name="subject" required />
      </label>
      <label>
        Message
        <textarea name="body" required minLength={20} />
      </label>
      <SubmitButton>Send message</SubmitButton>
    </BoundForm>
  );
}

export function ProfileForm({
  action,
  user,
}: {
  action: Action;
  user: { name: string; title: string; phone: string; household: string; email: string };
}) {
  return (
    <BoundForm action={action}>
      <label>
        Name
        <input name="name" required defaultValue={user.name} />
      </label>
      <label>
        Title
        <input name="title" defaultValue={user.title} />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={user.phone} />
      </label>
      <label>
        Household
        <input name="household" defaultValue={user.household} />
      </label>
      <p className="fine">Email stays {user.email}. An administrator changes it.</p>
      <fieldset>
        <legend>Change password</legend>
        <label>
          Current password
          <input name="current" type="password" autoComplete="current-password" />
        </label>
        <label>
          New password
          <input name="password" type="password" autoComplete="new-password" />
        </label>
        <label>
          Confirm new password
          <input name="confirm" type="password" autoComplete="new-password" />
        </label>
      </fieldset>
      <SubmitButton>Save profile</SubmitButton>
    </BoundForm>
  );
}

export function HouseholdForm({ action, household }: { action: Action; household: string }) {
  return (
    <BoundForm action={action}>
      <label>
        Household name
        <input name="household" defaultValue={household} maxLength={80} />
      </label>
      <p className="fine">This label sits on your account. It does not change a room word or a filing.</p>
      <SubmitButton>Save household</SubmitButton>
    </BoundForm>
  );
}

export function UserForm({
  action,
  user,
  roles,
  lockAdmin,
}: {
  action: Action;
  user?: { id: string; name: string; email: string; title: string; phone: string; household: string; active: boolean; roleId: string };
  roles: { id: string; name: string }[];
  lockAdmin: boolean;
}) {
  const choices = lockAdmin ? roles.filter((role) => role.name !== "ADMIN") : roles;
  return (
    <BoundForm action={action}>
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label>
        Name
        <input name="name" required defaultValue={user?.name ?? ""} />
      </label>
      <label>
        Email
        <input name="email" type="email" required defaultValue={user?.email ?? ""} />
      </label>
      <label>
        Title
        <input name="title" defaultValue={user?.title ?? ""} />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={user?.phone ?? ""} />
      </label>
      <label>
        Household
        <input name="household" defaultValue={user?.household ?? ""} />
      </label>
      <label>
        Role
        <select name="roleId" defaultValue={user?.roleId ?? choices[0]?.id} required>
          {choices.map((role) => (
            <option key={role.id} value={role.id}>
              {role.name}
            </option>
          ))}
        </select>
      </label>
      <label className="choice">
        <input type="checkbox" name="active" defaultChecked={user?.active ?? true} />
        Active
      </label>
      <label>
        {user ? "New password" : "Password"}
        <input name="password" type="password" autoComplete="new-password" required={!user} />
      </label>
      <SubmitButton>{user ? "Save user" : "Create user"}</SubmitButton>
    </BoundForm>
  );
}

export function RoleForm({
  action,
  role,
  permissions,
  selected,
  locked,
}: {
  action: Action;
  role?: { id: string; name: string; description: string; system: boolean };
  permissions: { key: string; description: string }[];
  selected: string[];
  locked: string[];
}) {
  const chosen = new Set(selected);
  return (
    <BoundForm action={action}>
      {role ? <input type="hidden" name="id" value={role.id} /> : null}
      {role ? (
        <p>
          Role <strong>{role.name}</strong>
          {role.system ? " is built in." : "."}
        </p>
      ) : (
        <label>
          Name
          <input name="name" required placeholder="FLOOR" />
        </label>
      )}
      <label>
        Description
        <textarea name="description" required defaultValue={role?.description ?? ""} />
      </label>
      <fieldset>
        <legend>Permissions</legend>
        {permissions.map((permission) => {
          const denied = locked.includes(permission.key);
          return (
            <label key={permission.key} className="choice">
              <input
                type="checkbox"
                name="permission"
                value={permission.key}
                defaultChecked={chosen.has(permission.key) && !denied}
                disabled={denied}
              />
              <span>
                {permission.key}
                <span className="fine"> {permission.description}</span>
                {denied ? <span className="fine"> Staff cannot hold this key.</span> : null}
              </span>
            </label>
          );
        })}
      </fieldset>
      <SubmitButton>{role ? "Save role" : "Create role"}</SubmitButton>
    </BoundForm>
  );
}

export function PostForm({
  action,
  post,
}: {
  action: Action;
  post?: { id: string; title: string; slug: string; excerpt: string; content: string; authorName: string; published: boolean };
}) {
  return (
    <BoundForm action={action}>
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label>
        Title
        <input name="title" required defaultValue={post?.title ?? ""} />
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={post?.slug ?? ""} placeholder="leave blank to build from the title" />
      </label>
      <label>
        Excerpt
        <textarea name="excerpt" required defaultValue={post?.excerpt ?? ""} />
      </label>
      <label>
        Note
        <textarea name="content" required defaultValue={post?.content ?? ""} />
      </label>
      <label>
        Author name
        <input name="authorName" required defaultValue={post?.authorName ?? "Step Check"} />
      </label>
      <label className="choice">
        <input type="checkbox" name="published" defaultChecked={post?.published ?? false} />
        Published
      </label>
      <SubmitButton>{post ? "Save note" : "Create note"}</SubmitButton>
    </BoundForm>
  );
}

export function QuoteForm({
  action,
  quote,
}: {
  action: Action;
  quote?: { id: string; name: string; role: string; company: string; quote: string; published: boolean; sortOrder: number };
}) {
  return (
    <BoundForm action={action}>
      {quote ? <input type="hidden" name="id" value={quote.id} /> : null}
      <label>
        Name
        <input name="name" required defaultValue={quote?.name ?? ""} />
      </label>
      <label>
        Role
        <input name="role" required defaultValue={quote?.role ?? ""} />
      </label>
      <label>
        Household or desk
        <input name="company" required defaultValue={quote?.company ?? ""} />
      </label>
      <label>
        Quote
        <textarea name="quote" required defaultValue={quote?.quote ?? ""} />
      </label>
      <label>
        Sort order
        <input name="sortOrder" type="number" min={0} defaultValue={quote?.sortOrder ?? 0} />
      </label>
      <label className="choice">
        <input type="checkbox" name="published" defaultChecked={quote?.published ?? true} />
        Published
      </label>
      <SubmitButton>{quote ? "Save testimonial" : "Add testimonial"}</SubmitButton>
    </BoundForm>
  );
}

export function PlanForm({
  action,
  plan,
  features,
}: {
  action: Action;
  plan?: { id: string; name: string; priceCents: number; interval: string; description: string; highlighted: boolean; sortOrder: number };
  features: string;
}) {
  return (
    <BoundForm action={action}>
      {plan ? <input type="hidden" name="id" value={plan.id} /> : null}
      <label>
        Name
        <input name="name" required defaultValue={plan?.name ?? ""} />
      </label>
      <label>
        Price in dollars
        <input name="priceDollars" type="number" min={0} step="0.01" required defaultValue={plan ? (plan.priceCents / 100).toString() : "0"} />
      </label>
      <label>
        Interval
        <select name="interval" defaultValue={plan?.interval ?? "month"}>
          <option value="month">month</option>
          <option value="year">year</option>
        </select>
      </label>
      <label>
        Description
        <textarea name="description" required defaultValue={plan?.description ?? ""} />
      </label>
      <label>
        Features, one per line
        <textarea name="features" required defaultValue={features} />
      </label>
      <label>
        Sort order
        <input name="sortOrder" type="number" min={0} defaultValue={plan?.sortOrder ?? 0} />
      </label>
      <label className="choice">
        <input type="checkbox" name="highlighted" defaultChecked={plan?.highlighted ?? false} />
        Highlight on the pricing page
      </label>
      <SubmitButton>{plan ? "Save plan" : "Add plan"}</SubmitButton>
    </BoundForm>
  );
}

export function MediaForm({
  action,
  asset,
}: {
  action: Action;
  asset?: { id: string; title: string; kind: string; caption: string; body: string };
}) {
  return (
    <BoundForm action={action}>
      {asset ? <input type="hidden" name="id" value={asset.id} /> : null}
      <label>
        Title
        <input name="title" required defaultValue={asset?.title ?? ""} />
      </label>
      <label>
        Kind
        <select name="kind" defaultValue={asset?.kind ?? "mark"}>
          <option value="mark">mark</option>
          <option value="numeral">numeral</option>
          <option value="caption">caption</option>
        </select>
      </label>
      <label>
        Caption
        <input name="caption" defaultValue={asset?.caption ?? ""} />
      </label>
      <label>
        Description
        <textarea name="body" required defaultValue={asset?.body ?? ""} />
      </label>
      <p className="fine">This catalog stores words only. There is no upload.</p>
      <SubmitButton>{asset ? "Save media note" : "Add media note"}</SubmitButton>
    </BoundForm>
  );
}

export function SettingsForm({
  action,
  productName,
  supportEmail,
  gapEnabled,
}: {
  action: Action;
  productName: string;
  supportEmail: string;
  gapEnabled: boolean;
}) {
  return (
    <BoundForm action={action}>
      <label>
        Product name
        <input name="productName" defaultValue={productName} />
      </label>
      <label>
        Support email
        <input name="supportEmail" type="email" required defaultValue={supportEmail} />
      </label>
      <label className="choice">
        <input type="checkbox" name="gapEnabled" defaultChecked={gapEnabled} />
        gapEnabled
      </label>
      <p className="fine">When gapEnabled is off, HOME_GAP stays pending and files nothing. The flag does not create a score.</p>
      <SubmitButton>Save settings</SubmitButton>
    </BoundForm>
  );
}

export function NoticeForm({ action, users }: { action: Action; users: { id: string; name: string; email: string }[] }) {
  return (
    <BoundForm action={action}>
      <label>
        Person
        <select name="userId" required defaultValue={users[0]?.id}>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name} ({user.email})
            </option>
          ))}
        </select>
      </label>
      <label>
        Title
        <input name="title" required />
      </label>
      <label>
        Notice
        <textarea name="body" required />
      </label>
      <label>
        Desk link
        <input name="href" placeholder="/desk/gaps" />
      </label>
      <p className="fine">This stays inside the desk. Step Check does not send email.</p>
      <SubmitButton>Send notice</SubmitButton>
    </BoundForm>
  );
}
