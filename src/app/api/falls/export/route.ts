import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { fallsToCsv } from "@/lib/falls-csv";
import { hasPermission } from "@/lib/permissions";
import { fallScope } from "@/lib/records";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  if (user.role.name !== "USER" && !hasPermission(user, "falls.export")) {
    return new NextResponse("Export is not available for this account.", { status: 403 });
  }
  const falls = await prisma.fall.findMany({
    where: fallScope(user),
    include: { gap: true },
    orderBy: { occurredOn: "desc" },
  });
  const body = fallsToCsv(falls);
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="step-check-home-list.csv"',
    },
  });
}
