export type ActionState = { error?: string; ok?: string };

const NOTICES: Record<string, string> = {
  "fall-saved": "Fall saved. HOME_GAP will file the home list when it runs.",
  "fall-deleted": "That fall and its home list were removed.",
  "user-saved": "Account saved.",
  "user-deleted": "Account deleted.",
  "role-saved": "Role saved. Staff still cannot delete users or edit roles.",
  "role-deleted": "Role deleted.",
  "settings-saved": "Settings saved.",
  "profile-saved": "Profile saved.",
  "household-saved": "Household name saved.",
  "jobs-ran": "Pending HOME_GAP jobs were processed.",
  "sweep-queued": "A HOME_GAP sweep is queued. Run pending jobs to file open lists.",
  "post-saved": "Note saved.",
  "post-deleted": "Note deleted.",
  "contact-sent": "Message received. The desk will read it here. Nothing is emailed.",
  "contact-deleted": "Message deleted.",
  "contact-read": "Message marked read.",
  "testimonial-saved": "Testimonial saved.",
  "testimonial-deleted": "Testimonial deleted.",
  "plan-saved": "Plan saved. There is no checkout.",
  "plan-deleted": "Plan deleted.",
  "media-saved": "Media note saved. No file was uploaded.",
  "media-deleted": "Media note deleted.",
  "notice-sent": "In-app notice sent.",
  "notices-read": "Notices marked read.",
  "notice-read": "Notice marked read.",
};

const ERRORS: Record<string, string> = {
  missing: "That record is no longer there.",
  "own-account": "You cannot delete the account you are signed in with.",
  "last-admin": "Keep at least one active administrator.",
  "has-falls": "This person still has falls. Remove those falls before deleting the account.",
  "system-role": "The built-in roles stay on the desk.",
  "role-in-use": "People still use this role.",
  "staff-blocked": "Staff cannot edit roles or delete users.",
};

export function flashMessage(notice?: string, error?: string) {
  if (error && ERRORS[error]) return { tone: "bad" as const, text: ERRORS[error] };
  if (notice && NOTICES[notice]) return { tone: "good" as const, text: NOTICES[notice] };
  return null;
}
