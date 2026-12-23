/** Youth Training Sessions: shared by the /training page, its form and its API route. */

/** PayPal pay-what-you-feel link. Leave empty to hide the payment buttons. */
const PAY_LINK = "https://www.paypal.com/ncp/payment/X2KQFENBFCJTJ";

export const TRAINING_PAY_LINK = process.env.NEXT_PUBLIC_PAYPAL_LINK_TRAINING?.trim() || PAY_LINK;

export const TRAINING_API_DEFAULT = "https://backoffice.nobackboard.com/sign/up/training";

export type TrainingSlot = {
  id: number;
  date: string;
  start: string;
  end: string;
  spots_left: number;
  open: boolean;
};

export type BookedSlot = Pick<TrainingSlot, "id" | "date" | "start" | "end">;

export const SKILL_LEVELS = [
  { value: "beginner", label: "Beginner", hint: "New to basketball or still learning the basics" },
  { value: "intermediate", label: "Intermediate", hint: "Plays rec, school or club ball" },
  { value: "advanced", label: "Advanced", hint: "Competes at a high school or club level" },
] as const;

/** "13:00" -> "1:00 PM" */
export function formatTime(time: string): string {
  const [hour, minute] = time.split(":").map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}

/** "2026-12-28" -> "Monday, December 28" */
export function formatDay(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function groupByDay(slots: TrainingSlot[]): Array<{ date: string; slots: TrainingSlot[] }> {
  const days: Array<{ date: string; slots: TrainingSlot[] }> = [];
  for (const slot of slots) {
    const day = days.find((entry) => entry.date === slot.date);
    if (day) day.slots.push(slot);
    else days.push({ date: slot.date, slots: [slot] });
  }
  return days;
}

/** Only the fields the back office expects, so nothing else is passed along. */
export function pickSignUp(body: Record<string, unknown>): Record<string, unknown> {
  const keys = ["parent_name", "email", "phone", "child_first", "child_last", "child_dob", "skill_level", "slot_ids"];
  return Object.fromEntries(keys.map((key) => [key, body[key]]));
}
