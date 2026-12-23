import assert from "node:assert/strict";
import { test } from "node:test";
import { formatDay, formatTime, groupByDay, pickSignUp } from "./training.ts";

test("times and days read the way parents expect", () => {
  assert.equal(formatTime("13:00"), "1:00 PM");
  assert.equal(formatTime("14:30"), "2:30 PM");
  assert.equal(formatDay("2026-12-28"), "Monday, December 28");
});

test("slots are grouped by day in order", () => {
  const slot = (id: number, date: string) => ({ id, date, start: "13:00", end: "14:30", spots_left: 1, open: true });
  const days = groupByDay([slot(1, "2026-12-28"), slot(2, "2026-12-28"), slot(3, "2026-12-29")]);
  assert.deepEqual(days.map((day) => day.slots.length), [2, 1]);
});

test("only known fields are passed on", () => {
  assert.equal("botCheck" in pickSignUp({ botCheck: "x", email: "a@b.co" }), false);
});
