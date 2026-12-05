import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .min(3, "Enter an email address.")
  .max(160, "That email is too long.")
  .email("Enter a valid email address.")
  .transform((value) => value.toLowerCase());

export const passwordSchema = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(72, "Use at most 72 characters.")
  .regex(/[A-Za-z]/, "Include at least one letter.")
  .regex(/[0-9]/, "Include at least one number.");

export const nameSchema = z.string().trim().min(2, "Enter a name.").max(80, "That name is too long.");

export const roomSchema = z
  .string()
  .trim()
  .min(2, "Use one room word, such as hall.")
  .max(24, "Keep the room word under 24 letters.")
  .regex(/^[A-Za-z][A-Za-z'-]*$/, "Use one room word, such as hall.")
  .transform((value) => value.toLowerCase());

const yesNo = z.string().refine((value) => value === "yes" || value === "no", "Answer yes or no.");

export const fallSchema = z.object({
  occurredOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date."),
  room: roomSchema,
  rugSecured: yesNo,
  lightWorking: yesNo,
  railPresent: yesNo,
  note: z.string().trim().max(400, "Keep the note under 400 characters."),
});

export const contactSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: z.string().trim().max(30, "Phone number is too long."),
  subject: z.string().trim().min(4, "Add a subject.").max(140, "Subject is too long."),
  body: z.string().trim().min(20, "Write at least 20 characters.").max(5000, "That message is too long."),
});

export const roleNameSchema = z
  .string()
  .trim()
  .min(2, "Role name is too short.")
  .max(32, "Role name is too long.")
  .regex(/^[A-Z][A-Z0-9_]*$/, "Use uppercase letters, numbers, and underscores. Start with a letter.");

export const postSchema = z.object({
  title: z.string().trim().min(6, "Title is too short.").max(140, "Title is too long."),
  slug: z.string().trim().max(80, "Slug is too long."),
  excerpt: z.string().trim().min(20, "Excerpt should be at least 20 characters.").max(280, "Excerpt is too long."),
  content: z.string().trim().min(80, "Write a fuller note.").max(20000, "That note is too long."),
  authorName: z.string().trim().min(2, "Add an author name.").max(80, "Author name is too long."),
});

export const quoteSchema = z.object({
  name: nameSchema,
  role: z.string().trim().min(2, "Add a role.").max(80, "Role is too long."),
  company: z.string().trim().min(2, "Add a household or desk name.").max(80, "Name is too long."),
  quote: z.string().trim().min(20, "Quote should be at least 20 characters.").max(400, "Quote is too long."),
  sortOrder: z.coerce.number().int().min(0).max(999),
});

export const planSchema = z.object({
  name: z.string().trim().min(2, "Name the plan.").max(40, "Plan name is too long."),
  priceCents: z.coerce.number().int().min(0, "Price cannot be negative.").max(100000000, "Price is too large."),
  interval: z.enum(["month", "year"]),
  description: z.string().trim().min(12, "Add a short description.").max(240, "Description is too long."),
  features: z.string().trim().min(3, "Add at least one feature.").max(2000, "Feature list is too long."),
  sortOrder: z.coerce.number().int().min(0).max(999),
});

export const mediaSchema = z.object({
  title: z.string().trim().min(2, "Add a title.").max(80, "Title is too long."),
  kind: z.enum(["mark", "numeral", "caption"]),
  caption: z.string().trim().max(160, "Caption is too long."),
  body: z.string().trim().min(12, "Describe the mark in a sentence or two.").max(2000, "That note is too long."),
});

export const noticeSchema = z.object({
  userId: z.string().min(1, "Choose a person."),
  title: z.string().trim().min(4, "Add a title.").max(120, "Title is too long."),
  body: z.string().trim().min(10, "Write a short notice.").max(500, "Notice is too long."),
});
