import { CLEAR_LINE, FIX_LINE, JOB_HOME_GAP, PERMISSIONS, STAFF_DENIED, USER_PERMISSIONS } from "../src/lib/constants";
import { loadEnv } from "../src/lib/load-env";

loadEnv();

function onDay(iso: string) {
  return new Date(`${iso}T12:00:00+06:00`);
}

const posts = [
  {
    slug: "three-checks-on-the-home-list",
    title: "Three checks on the home list",
    excerpt: "Rug secured, light working, and rail present. Each one is yes or no, and a no is named.",
    authorName: "Step Check",
    publishedAt: onDay("2026-11-12"),
    content: `Step Check asks three questions and stores each one as yes or no.

Rug secured asks whether the rug lies flat and stays put. Light working asks whether the light in that room turns on. Rail present asks whether a rail is there to hold.

You answer from the room in front of you. The form has no file field. A photograph is not part of the record, and nothing on the page reads a picture.

The room word, such as hall, is only so you can find the fall later. It does not change which items are named.`,
  },
  {
    slug: "a-room-word-is-only-a-word",
    title: "A room word is only a word",
    excerpt: "Hall, kitchen, stair, and bath are labels. They are not a diagnosis and they are not a score.",
    authorName: "Step Check",
    publishedAt: onDay("2026-11-20"),
    content: `Write one word for the place. Hall is enough. A sentence about the doorway is harder to scan on the calendar, so the form keeps a single word.

Two falls can share a room word. They stay two rows, each with its own date and its own three answers. The kitchen list does not borrow the hall answers.

The calendar prints that word on the day. The large numeral is the date. It is not a fall-risk number, and Step Check does not compute one.

If you are unsure of the room, use the word you would say out loud to someone helping you. Then answer rug, light, and rail for that place only.`,
  },
  {
    slug: "what-home-gap-files",
    title: "What HOME_GAP files",
    excerpt: "Every no is named. All yes files a clear line. gapEnabled can make the job wait.",
    authorName: "Step Check",
    publishedAt: onDay("2026-11-28"),
    content: `HOME_GAP reads the three booleans. It does not read the note, and it does not add the answers into a score.

If rug, light, or rail is no, the job lists those words and files: Fix that item or ask someone to help, and share the list with a clinician.

If every answer is yes, the job files: No gap on this list. That line means this list has no named item. It is not a clearance, and it is not a promise about the next week.

gapEnabled lives in settings. While it is off, saving a fall still queues HOME_GAP, but the runner leaves that job pending. Turning the flag on and running pending jobs writes the filing from the answers already stored.

Staff can run that queue. Staff cannot edit roles, and staff cannot delete users.`,
  },
];

async function main() {
  const { hash } = await import("bcryptjs");
  const { prisma } = await import("../src/lib/prisma");
  const { enqueueJob, processPendingJobs } = await import("../src/lib/jobs");

  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.job.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.gap.deleteMany();
  await prisma.fall.deleteMany();
  await prisma.user.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.permission.deleteMany();

  await prisma.permission.createMany({
    data: PERMISSIONS.map(([key, description]) => ({ key, description })),
  });
  const permissions = await prisma.permission.findMany();
  const byKey = Object.fromEntries(permissions.map((permission) => [permission.key, permission.id]));

  async function makeRole(name: string, description: string, keys: string[]) {
    const role = await prisma.role.create({ data: { name, description, system: true } });
    await prisma.rolePermission.createMany({
      data: keys.map((key) => ({ roleId: role.id, permissionId: byKey[key] })),
    });
    return role;
  }

  const adminRole = await makeRole(
    "ADMIN",
    "Full desk access, including roles and user deletion.",
    PERMISSIONS.map(([key]) => key),
  );
  const staffRole = await makeRole(
    "STAFF",
    "Runs HOME_GAP and the household desk. Cannot edit roles or delete users.",
    PERMISSIONS.map(([key]) => key).filter((key) => !STAFF_DENIED.has(key)),
  );
  const userRole = await makeRole("USER", "Logs falls and reads their own home lists.", [...USER_PERMISSIONS]);

  const [adminHash, staffHash, userHash] = await Promise.all([
    hash("Admin12345!", 10),
    hash("Staff12345!", 10),
    hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@stepcheck.test",
      name: "Nabila Chowdhury",
      title: "Desk steward",
      phone: "555-0148",
      household: "Step Check desk",
      passwordHash: adminHash,
      roleId: adminRole.id,
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@stepcheck.test",
      name: "Owen Marsh",
      title: "Household aide",
      phone: "555-0172",
      household: "Step Check desk",
      passwordHash: staffHash,
      roleId: staffRole.id,
    },
  });
  const person = await prisma.user.create({
    data: {
      email: "user@stepcheck.test",
      name: "Helen Park",
      title: "Home account",
      phone: "555-0194",
      household: "Park landing",
      passwordHash: userHash,
      roleId: userRole.id,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "productName", value: "Step Check" },
      { key: "supportEmail", value: "me@imrandev.bd" },
      { key: "gapEnabled", value: "true" },
    ],
  });

  const hall = await prisma.fall.create({
    data: {
      occurredOn: onDay("2026-12-01"),
      room: "hall",
      rugSecured: false,
      lightWorking: true,
      railPresent: false,
      note: "Remembered the hall after coming in from the porch.",
      authorId: person.id,
      createdAt: onDay("2026-12-01"),
      gap: { create: { filed: false } },
    },
  });
  const kitchen = await prisma.fall.create({
    data: {
      occurredOn: onDay("2026-12-04"),
      room: "kitchen",
      rugSecured: true,
      lightWorking: true,
      railPresent: true,
      note: "All three answers were yes in the kitchen.",
      authorId: person.id,
      createdAt: onDay("2026-12-04"),
      gap: { create: { filed: false } },
    },
  });

  await enqueueJob(JOB_HOME_GAP, { fallId: hall.id });
  await enqueueJob(JOB_HOME_GAP, { fallId: kitchen.id });
  await processPendingJobs();

  const hallGap = await prisma.gap.findUnique({ where: { fallId: hall.id } });
  const kitchenGap = await prisma.gap.findUnique({ where: { fallId: kitchen.id } });
  const namedParts = (hallGap?.named ?? "").split(", ").filter(Boolean);
  if (!hallGap?.filed || namedParts[0] !== "rug" || namedParts[1] !== "rail" || namedParts.includes("light")) {
    throw new Error(`Seed did not name rug and rail. Named: ${hallGap?.named ?? ""}`);
  }
  if (hallGap.filing !== FIX_LINE) {
    throw new Error(`Seed filing was ${hallGap.filing}`);
  }
  if (!kitchenGap?.filed || kitchenGap.named !== "" || kitchenGap.filing !== CLEAR_LINE) {
    throw new Error("Seed did not file a clear second list.");
  }

  const hallJob = await prisma.job.findFirst({ where: { result: { contains: "rug" } } });
  if (!hallJob?.result?.includes("rug") || !hallJob.result.includes("rail") || !hallJob.result.includes(FIX_LINE)) {
    throw new Error("Seed job result did not name rug and rail.");
  }

  for (const post of posts) {
    await prisma.blogPost.create({ data: { ...post, published: true } });
  }

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Priya Sen",
        role: "Household",
        company: "North landing",
        quote: "I wrote hall, marked the rug and the rail no, and the list named both. I took that list to the clinic visit.",
        sortOrder: 1,
      },
      {
        name: "Ed Lang",
        role: "Son",
        company: "Lang kitchen",
        quote: "The kitchen list was all yes, so the filing said there was no gap on this list. We still kept our usual habits.",
        sortOrder: 2,
      },
      {
        name: "Mara Quinn",
        role: "Clinic aide",
        company: "Stone desk",
        quote: "Staff can run the job. We cannot delete a person or change a role. That split is the point of the desk.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Landing",
        priceCents: 0,
        interval: "month",
        description: "Public pages, the three checks, and the disclaimer.",
        features: JSON.stringify(["Three home checks", "Public notes", "Disclaimer on every filing"]),
        sortOrder: 1,
      },
      {
        name: "Household",
        priceCents: 800,
        interval: "month",
        description: "Log falls, read filings, and download the CSV.",
        features: JSON.stringify(["Unlimited falls", "In-app notices", "CSV of the home list", "Calendar of room words"]),
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "Desk",
        priceCents: 3600,
        interval: "month",
        description: "Staff review, the job queue, and the audit. No checkout in the app.",
        features: JSON.stringify(["Staff seats", "HOME_GAP button", "Audit log", "Role split that blocks staff deletes"]),
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        title: "Moss check",
        kind: "mark",
        caption: "A moss square with a check means yes.",
        body: "The yes mark is a moss square and the word Yes. Color is not the only signal. A no uses a stone dash and the word No, plus the short name rug, light, or rail.",
        createdById: admin.id,
      },
      {
        title: "Stone numeral 3",
        kind: "numeral",
        caption: "Three is the size of the home list.",
        body: "The large numeral 3 counts the fixed checks. Other large numerals count falls and lists. None of them is a clinical fall-risk score.",
        createdById: admin.id,
      },
      {
        title: "Room word hall",
        kind: "caption",
        caption: "Hall is a label.",
        body: "The seeded fall uses the room word hall. Rug is no, light is yes, and rail is no, so the filing names rug and rail.",
        createdById: admin.id,
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Helen Park",
      email: "user@stepcheck.test",
      phone: "555-0194",
      subject: "Rail in the hall",
      body: "We logged a fall in the hall. Rug and rail were no. Can staff see that list without turning it into a score?",
      status: "open",
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: admin.id,
      action: "seed.load",
      entity: "Setting",
      meta: JSON.stringify({ hall: "rug, rail", kitchen: CLEAR_LINE, gapEnabled: true }),
    },
  });

  console.log(
    JSON.stringify({
      hall: { room: "hall", named: hallGap.named, filing: hallGap.filing },
      kitchen: { room: "kitchen", named: kitchenGap.named, filing: kitchenGap.filing },
    }),
  );
  await prisma.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
