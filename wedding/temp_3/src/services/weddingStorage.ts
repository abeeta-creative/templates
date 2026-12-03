import { GuestMessage, RsvpSubmission, WEDDING_DATA } from "@/data/wedding";

/**
 * Local browser storage service for demo RSVP and guestbook submissions.
 * Isolated from UI components so it can be replaced with real API calls later.
 */

export async function submitRsvpDemo(
  payload: Omit<RsvpSubmission, "id" | "submittedAt">
): Promise<RsvpSubmission> {
  // Simulate realistic network latency for loading state feedback
  await new Promise((resolve) => setTimeout(resolve, 650));

  const submission: RsvpSubmission = {
    ...payload,
    id: `rsvp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    submittedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    const existing = getStoredRsvps();
    const updated = [submission, ...existing];
    window.localStorage.setItem(
      WEDDING_DATA.storageKeys.rsvp,
      JSON.stringify(updated)
    );
  }

  return submission;
}

export function getStoredRsvps(): RsvpSubmission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(WEDDING_DATA.storageKeys.rsvp);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getStoredGuestMessages(): GuestMessage[] {
  if (typeof window === "undefined") return WEDDING_DATA.initialGuestMessages;
  try {
    const raw = window.localStorage.getItem(WEDDING_DATA.storageKeys.guestbook);
    if (!raw) return WEDDING_DATA.initialGuestMessages;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return WEDDING_DATA.initialGuestMessages;
    }
    return parsed;
  } catch {
    return WEDDING_DATA.initialGuestMessages;
  }
}

export async function addGuestMessageDemo(
  name: string,
  message: string
): Promise<GuestMessage[]> {
  await new Promise((resolve) => setTimeout(resolve, 450));

  const newEntry: GuestMessage = {
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };

  const current = getStoredGuestMessages();
  const updated = [newEntry, ...current];

  if (typeof window !== "undefined") {
    window.localStorage.setItem(
      WEDDING_DATA.storageKeys.guestbook,
      JSON.stringify(updated)
    );
  }

  return updated;
}
