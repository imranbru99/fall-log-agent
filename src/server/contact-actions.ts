"use server";

import { redirect } from "next/navigation";
import { dbError } from "@/lib/db-error";
import { field, firstIssue } from "@/lib/form";
import type { ActionState } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validators";

export async function sendContactAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (field(formData, "company_website")) return { ok: "Message received." };
  const parsed = contactSchema.safeParse({
    name: field(formData, "name"),
    email: field(formData, "email"),
    phone: field(formData, "phone"),
    subject: field(formData, "subject"),
    body: field(formData, "body"),
  });
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  try {
    await prisma.contactMessage.create({ data: parsed.data });
  } catch (error) {
    return { error: dbError(error, "Could not save that message.") };
  }
  redirect("/contact?notice=contact-sent");
}
