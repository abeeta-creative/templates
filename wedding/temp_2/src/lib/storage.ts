export interface RsvpSubmission {
  id: string;
  fullName: string;
  phone: string;
  attendance: "attending" | "unable";
  guestCount: number;
  dietaryOrMessage: string;
  submittedAt: string;
}

export interface GuestBookEntry {
  id: string;
  guestName: string;
  message: string;
  createdAt: string;
  isLocalDemo: boolean;
}

const RSVP_STORAGE_KEY = "kaba_wedding_rsvp_v1";
const GUESTBOOK_STORAGE_KEY = "kaba_wedding_guestbook_v1";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadSavedRsvp(): RsvpSubmission | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(RSVP_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as RsvpSubmission;
    if (!parsed || typeof parsed.fullName !== "string") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveRsvpDemo(
  payload: Omit<RsvpSubmission, "id" | "submittedAt">
): RsvpSubmission {
  const record: RsvpSubmission = {
    ...payload,
    id: `rsvp-${Date.now()}`,
    submittedAt: new Date().toISOString(),
  };

  if (isBrowser()) {
    window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(record));
  }

  return record;
}

export function clearSavedRsvp(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(RSVP_STORAGE_KEY);
}

export function loadGuestBookEntries(): GuestBookEntry[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(GUESTBOOK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is GuestBookEntry =>
        item &&
        typeof item.id === "string" &&
        typeof item.guestName === "string" &&
        typeof item.message === "string"
    );
  } catch {
    return [];
  }
}

export function saveGuestBookEntryDemo(
  guestName: string,
  message: string
): GuestBookEntry {
  const entry: GuestBookEntry = {
    id: `msg-${Date.now()}`,
    guestName: guestName.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString(),
    isLocalDemo: true,
  };

  if (isBrowser()) {
    const existing = loadGuestBookEntries();
    const updated = [entry, ...existing];
    window.localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(updated));
  }

  return entry;
}
