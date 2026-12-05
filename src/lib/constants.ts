export const APP_ZONE = "Asia/Dhaka";

export const JOB_HOME_GAP = "HOME_GAP";

export const FIX_LINE = "Fix that item or ask someone to help, and share the list with a clinician.";
export const CLEAR_LINE = "No gap on this list.";

export const DISCLAIMER =
  "Step Check does not compute a clinical fall-risk score and does not diagnose. It stores a date, a room word, and three yes or no answers. HOME_GAP names every no. Share that list with a clinician.";

export const CSV_HEADER = "date,room,rug,light,rail,named,filing";

export const HOME_ITEMS = [
  {
    field: "rugSecured",
    name: "rug",
    label: "Rug secured",
    prompt: "Does the rug lie flat and stay put?",
  },
  {
    field: "lightWorking",
    name: "light",
    label: "Light working",
    prompt: "Does the light in this room turn on?",
  },
  {
    field: "railPresent",
    name: "rail",
    label: "Rail present",
    prompt: "Is a rail there to hold?",
  },
] as const;

export type HomeField = (typeof HOME_ITEMS)[number]["field"];

export const PERMISSIONS = [
  ["falls.write", "Log a fall with a room word and the three home answers"],
  ["falls.read", "Read every fall on the desk"],
  ["falls.manage", "Edit or delete any fall"],
  ["falls.export", "Download the household CSV"],
  ["users.read", "View accounts"],
  ["users.write", "Create and update accounts"],
  ["users.delete", "Delete accounts"],
  ["roles.manage", "Create and edit roles and their permissions"],
  ["audit.read", "Read the audit log"],
  ["jobs.manage", "View the job queue and run HOME_GAP"],
  ["settings.manage", "Edit settings and the gapEnabled flag"],
  ["blog.manage", "Write and publish notes"],
  ["notifications.manage", "Send an in-app notice"],
  ["messages.read", "Read contact messages"],
  ["media.manage", "Keep the text media catalog"],
  ["content.manage", "Edit testimonials and pricing"],
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number][0];

export const STAFF_DENIED = new Set<PermissionKey>(["users.delete", "roles.manage"]);

export const USER_PERMISSIONS: PermissionKey[] = ["falls.write"];

export const MEDIA_KINDS = ["mark", "numeral", "caption"] as const;
