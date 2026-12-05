import { cache } from "react";
import { prisma } from "@/lib/prisma";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function getFlag(key: string, fallback = true) {
  const value = await getSetting(key, fallback ? "true" : "false");
  return value === "true" || value === "1";
}

export async function saveSetting(key: string, value: string) {
  await prisma.setting.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });
}

export async function readSettings() {
  const [gapEnabled, productName, supportEmail] = await Promise.all([
    getFlag("gapEnabled", true),
    getSetting("productName", "Step Check"),
    getSetting("supportEmail", "me@imrandev.bd"),
  ]);
  return { gapEnabled, productName, supportEmail };
}

export const appSettings = cache(readSettings);
