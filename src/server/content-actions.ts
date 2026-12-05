"use server";

import { redirect } from "next/navigation";
import { audit } from "@/lib/audit";
import { requirePermission } from "@/lib/auth";
import { dbError } from "@/lib/db-error";
import { checked, field, firstIssue } from "@/lib/form";
import { slugify } from "@/lib/format";
import type { ActionState } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { mediaSchema, noticeSchema, planSchema, postSchema, quoteSchema } from "@/lib/validators";

export async function savePostAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requirePermission("blog.manage");
  const parsed = postSchema.safeParse({
    title: field(formData, "title"),
    slug: field(formData, "slug"),
    excerpt: field(formData, "excerpt"),
    content: field(formData, "content"),
    authorName: field(formData, "authorName"),
  });
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const slug = slugify(parsed.data.slug || parsed.data.title);
  if (slug.length < 3) return { error: "Slug needs a few letters." };
  const published = checked(formData, "published");
  const id = field(formData, "id");
  let nextPath = "";
  try {
    if (id) {
      const existing = await prisma.blogPost.findUnique({ where: { id } });
      if (!existing) return { error: "That note is no longer there." };
      await prisma.blogPost.update({
        where: { id },
        data: {
          ...parsed.data,
          slug,
          published,
          publishedAt: published ? existing.publishedAt ?? new Date() : null,
        },
      });
      await audit({ actorId: actor.id, action: "blog.update", entity: "BlogPost", entityId: id });
      nextPath = `/admin/blog/${id}?notice=post-saved`;
    } else {
      const created = await prisma.blogPost.create({
        data: {
          ...parsed.data,
          slug,
          published,
          publishedAt: published ? new Date() : null,
        },
      });
      await audit({ actorId: actor.id, action: "blog.create", entity: "BlogPost", entityId: created.id });
      nextPath = `/admin/blog/${created.id}?notice=post-saved`;
    }
  } catch (error) {
    return { error: dbError(error, "Could not save that note.") };
  }
  redirect(nextPath);
}

export async function deletePostAction(formData: FormData) {
  const actor = await requirePermission("blog.manage");
  const id = field(formData, "id");
  await prisma.blogPost.delete({ where: { id } });
  await audit({ actorId: actor.id, action: "blog.delete", entity: "BlogPost", entityId: id });
  redirect("/admin/blog?notice=post-deleted");
}

export async function saveTestimonialAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requirePermission("content.manage");
  const parsed = quoteSchema.safeParse({
    name: field(formData, "name"),
    role: field(formData, "role"),
    company: field(formData, "company"),
    quote: field(formData, "quote"),
    sortOrder: field(formData, "sortOrder") || "0",
  });
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const published = checked(formData, "published");
  const id = field(formData, "id");
  let nextPath = "";
  try {
    if (id) {
      await prisma.testimonial.update({ where: { id }, data: { ...parsed.data, published } });
      await audit({ actorId: actor.id, action: "testimonial.update", entity: "Testimonial", entityId: id });
      nextPath = `/admin/testimonials/${id}?notice=testimonial-saved`;
    } else {
      const created = await prisma.testimonial.create({ data: { ...parsed.data, published } });
      await audit({ actorId: actor.id, action: "testimonial.create", entity: "Testimonial", entityId: created.id });
      nextPath = `/admin/testimonials/${created.id}?notice=testimonial-saved`;
    }
  } catch (error) {
    return { error: dbError(error, "Could not save that testimonial.") };
  }
  redirect(nextPath);
}

export async function deleteTestimonialAction(formData: FormData) {
  const actor = await requirePermission("content.manage");
  const id = field(formData, "id");
  await prisma.testimonial.delete({ where: { id } });
  await audit({ actorId: actor.id, action: "testimonial.delete", entity: "Testimonial", entityId: id });
  redirect("/admin/testimonials?notice=testimonial-deleted");
}

export async function savePlanAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requirePermission("content.manage");
  const dollars = field(formData, "priceDollars");
  const cents = Math.round(Number(dollars) * 100);
  const parsed = planSchema.safeParse({
    name: field(formData, "name"),
    priceCents: Number.isFinite(cents) ? cents : -1,
    interval: field(formData, "interval"),
    description: field(formData, "description"),
    features: field(formData, "features"),
    sortOrder: field(formData, "sortOrder") || "0",
  });
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const features = JSON.stringify(
    parsed.data.features
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
  );
  const highlighted = checked(formData, "highlighted");
  const id = field(formData, "id");
  const data = { ...parsed.data, features, highlighted };
  let nextPath = "";
  try {
    if (id) {
      await prisma.pricingPlan.update({ where: { id }, data });
      await audit({ actorId: actor.id, action: "pricing.update", entity: "PricingPlan", entityId: id });
      nextPath = `/admin/pricing/${id}?notice=plan-saved`;
    } else {
      const created = await prisma.pricingPlan.create({ data });
      await audit({ actorId: actor.id, action: "pricing.create", entity: "PricingPlan", entityId: created.id });
      nextPath = `/admin/pricing/${created.id}?notice=plan-saved`;
    }
  } catch (error) {
    return { error: dbError(error, "Could not save that plan.") };
  }
  redirect(nextPath);
}

export async function deletePlanAction(formData: FormData) {
  const actor = await requirePermission("content.manage");
  const id = field(formData, "id");
  await prisma.pricingPlan.delete({ where: { id } });
  await audit({ actorId: actor.id, action: "pricing.delete", entity: "PricingPlan", entityId: id });
  redirect("/admin/pricing?notice=plan-deleted");
}

export async function saveMediaAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requirePermission("media.manage");
  const parsed = mediaSchema.safeParse({
    title: field(formData, "title"),
    kind: field(formData, "kind"),
    caption: field(formData, "caption"),
    body: field(formData, "body"),
  });
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const id = field(formData, "id");
  let nextPath = "";
  try {
    if (id) {
      await prisma.mediaAsset.update({ where: { id }, data: parsed.data });
      await audit({ actorId: actor.id, action: "media.update", entity: "MediaAsset", entityId: id });
      nextPath = `/admin/media/${id}?notice=media-saved`;
    } else {
      const created = await prisma.mediaAsset.create({
        data: { ...parsed.data, createdById: actor.id },
      });
      await audit({ actorId: actor.id, action: "media.create", entity: "MediaAsset", entityId: created.id });
      nextPath = `/admin/media/${created.id}?notice=media-saved`;
    }
  } catch (error) {
    return { error: dbError(error, "Could not save that media note.") };
  }
  redirect(nextPath);
}

export async function deleteMediaAction(formData: FormData) {
  const actor = await requirePermission("media.manage");
  const id = field(formData, "id");
  await prisma.mediaAsset.delete({ where: { id } });
  await audit({ actorId: actor.id, action: "media.delete", entity: "MediaAsset", entityId: id });
  redirect("/admin/media?notice=media-deleted");
}

export async function markContactReadAction(formData: FormData) {
  const actor = await requirePermission("messages.read");
  const id = field(formData, "id");
  await prisma.contactMessage.update({ where: { id }, data: { status: "read" } });
  await audit({ actorId: actor.id, action: "contact.read", entity: "ContactMessage", entityId: id });
  redirect(`/admin/contacts/${id}?notice=contact-read`);
}

export async function deleteContactAction(formData: FormData) {
  const actor = await requirePermission("messages.read");
  const id = field(formData, "id");
  await prisma.contactMessage.delete({ where: { id } });
  await audit({ actorId: actor.id, action: "contact.delete", entity: "ContactMessage", entityId: id });
  redirect("/admin/contacts?notice=contact-deleted");
}

export async function sendNoticeAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requirePermission("notifications.manage");
  const parsed = noticeSchema.safeParse({
    userId: field(formData, "userId"),
    title: field(formData, "title"),
    body: field(formData, "body"),
  });
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const person = await prisma.user.findUnique({ where: { id: parsed.data.userId } });
  if (!person) return { error: "Choose a person on the desk." };
  const href = field(formData, "href").trim().slice(0, 160);
  await prisma.notification.create({
    data: {
      userId: person.id,
      title: parsed.data.title,
      body: parsed.data.body,
      href: href.startsWith("/desk") ? href : "/desk/notifications",
    },
  });
  await audit({ actorId: actor.id, action: "notice.send", entity: "Notification", entityId: person.id });
  redirect("/admin/notifications?notice=notice-sent");
}
