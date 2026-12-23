"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  type BookedSlot,
  formatDay,
  formatTime,
  groupByDay,
  SKILL_LEVELS,
  TRAINING_PAY_LINK,
  type TrainingSlot,
} from "@/lib/training";
import type { WaiverForm } from "@/lib/waivers";

type Waivers = { liability: WaiverForm; media: WaiverForm };

const emptyParent = { parent_name: "", email: "", phone: "" };
const emptyChild = { child_first: "", child_last: "", child_dob: "", skill_level: "" };

const slotTimes = (slot: BookedSlot) => `${formatTime(slot.start)} – ${formatTime(slot.end)}`;

function spotsText(slot: TrainingSlot) {
  if (slot.spots_left === 0) return "Full, sign-up closed";
  if (!slot.open) return "Closed";
  return slot.spots_left === 1 ? "1 spot left" : `${slot.spots_left} spots left`;
}

export default function TrainingForm({ waivers }: { waivers: Waivers }) {
  const [slots, setSlots] = useState<TrainingSlot[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [parent, setParent] = useState(emptyParent);
  const [child, setChild] = useState(emptyChild);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [guardian, setGuardian] = useState(false);
  const [botCheck, setBotCheck] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [booked, setBooked] = useState<{ child: string; slots: BookedSlot[]; emailed: boolean } | null>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  const loadSlots = useCallback(async () => {
    setLoadError(null);
    try {
      const response = await fetch("/api/training", { cache: "no-store" });
      const data = (await response.json()) as { slots?: TrainingSlot[]; error?: string };
      if (!response.ok || !data.slots) throw new Error(data.error ?? "We couldn't load the session times.");
      const fresh = data.slots;
      setSlots(fresh);
      // Let go of a time that filled up or closed since it was picked.
      setPicked((current) =>
        Object.fromEntries(
          Object.entries(current).filter(([, id]) =>
            fresh.some((slot) => slot.id === id && slot.open && slot.spots_left > 0),
          ),
        ),
      );
    } catch (problem) {
      setLoadError(problem instanceof Error ? problem.message : "We couldn't load the session times.");
    }
  }, []);

  // Keep the spot counts current while a parent fills in the form.
  useEffect(() => {
    if (booked) return;
    void loadSlots();
    const refresh = () => {
      if (document.visibilityState === "visible") void loadSlots();
    };
    const timer = window.setInterval(refresh, 30_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [loadSlots, booked]);

  useEffect(() => {
    if (booked) doneRef.current?.focus();
  }, [booked]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const slotIds = Object.values(picked);
    if (!slotIds.length) {
      setError("Choose at least one date and time.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const response = await fetch("/api/training", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parent, ...child, slot_ids: slotIds, guardian, botCheck }),
      });
      const data = (await response.json()) as { ok?: boolean; child?: string; slots?: BookedSlot[]; emailed?: boolean; error?: string };
      if (!response.ok || !data.ok || !data.child || !data.slots) {
        if (response.status === 409) void loadSlots();
        throw new Error(data.error ?? "We couldn't complete the sign-up. Please try again.");
      }
      trackEvent("contact_submit", { form: "youth_training" });
      setBooked({ child: data.child, slots: data.slots, emailed: data.emailed === true });
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "We couldn't complete the sign-up. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function signUpAnother() {
    setBooked(null);
    setChild(emptyChild);
    setPicked({});
    setGuardian(false);
  }

  if (booked) {
    return (
      <div className="form-panel training-done">
        <h3 ref={doneRef} tabIndex={-1} className="display">
          {booked.child} has a spot
        </h3>
        <ul className="training-booked">
          {booked.slots.map((slot) => (
            <li key={slot.id}>
              <strong>{formatDay(slot.date)}</strong> {slotTimes(slot)}
            </li>
          ))}
        </ul>
        <p>
          {booked.emailed
            ? `We emailed these times and the waiver links to ${parent.email}.`
            : "We couldn't send your confirmation email, but the spot is saved. Take a screenshot of these times and sign both waivers below."}
        </p>

        <div className="training-must" role="note">
          <h4>Now sign both waivers</h4>
          <p>
            {booked.child} can&apos;t take part in a training session until both forms are signed. Use
            the same name and birthdate you entered here.
          </p>
          <ol>
            {[
              { waiver: waivers.liability, label: "Liability waiver" },
              { waiver: waivers.media, label: "Media release" },
            ].map(({ waiver, label }) => (
              <li key={waiver.id}>
                <a className="btn dark" href={waiver.href} target="_blank" rel="noopener noreferrer">
                  Sign the {label.toLowerCase()}
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            ))}
          </ol>
        </div>

        {TRAINING_PAY_LINK ? (
          <div className="training-paid">
            <p>There&apos;s no set price for these first sessions. Pay what you feel they&apos;re worth.</p>
            <a className="btn outline" href={TRAINING_PAY_LINK} target="_blank" rel="noopener noreferrer">
              Pay with PayPal
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        ) : null}

        <button type="button" className="btn outline" onClick={signUpAnother}>
          Sign up another child
        </button>
      </div>
    );
  }

  if (loadError && !slots) {
    return (
      <div className="form-panel">
        <div className="form-message form-message-error" role="alert">
          {loadError}
        </div>
        <button type="button" className="btn outline" onClick={() => void loadSlots()}>
          Try again
        </button>
      </div>
    );
  }

  if (slots && !slots.some((slot) => slot.open)) {
    return (
      <div className="form-panel">
        <p>Registration for these sessions has closed.</p>
      </div>
    );
  }

  const parentInput = (key: keyof typeof emptyParent) => ({
    value: parent[key],
    onChange: (event: { target: { value: string } }) =>
      setParent((current) => ({ ...current, [key]: event.target.value })),
    required: true,
  });
  const childInput = (key: keyof typeof emptyChild) => ({
    value: child[key],
    onChange: (event: { target: { value: string } }) =>
      setChild((current) => ({ ...current, [key]: event.target.value })),
    required: true,
  });

  return (
    // data-hs-do-not-collect: HubSpot's tracking script must not copy a child's details.
    <form className="form-panel training-form" onSubmit={handleSubmit} data-hs-do-not-collect="true">
      <div className="training-must" role="note">
        <h3>Two waivers are required</h3>
        <p>
          Your child can&apos;t take part until you sign a liability waiver and a media release for
          them. You&apos;ll get links to both as soon as you sign up.
        </p>
      </div>

      <fieldset>
        <legend>Parent or guardian</legend>
        <div className="form-grid">
          <label className="form-field form-field-full">
            <span>Your name</span>
            <input {...parentInput("parent_name")} autoComplete="name" maxLength={100} />
          </label>
          <label className="form-field">
            <span>Email address</span>
            <input {...parentInput("email")} type="email" autoComplete="email" maxLength={254} />
          </label>
          <label className="form-field">
            <span>Phone number</span>
            <input {...parentInput("phone")} type="tel" autoComplete="tel" maxLength={40} />
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Your child</legend>
        <div className="form-grid">
          <label className="form-field">
            <span>First name</span>
            <input {...childInput("child_first")} autoComplete="off" maxLength={60} />
          </label>
          <label className="form-field">
            <span>Last name</span>
            <input {...childInput("child_last")} autoComplete="off" maxLength={60} />
          </label>
          <label className="form-field">
            <span>Birthdate</span>
            <input {...childInput("child_dob")} type="date" min="1920-01-01" max={new Date().toISOString().slice(0, 10)} suppressHydrationWarning autoComplete="off" />
            <small>These sessions are designed for ages 11 to 17.</small>
          </label>
        </div>
        <div className="training-skills" role="radiogroup" aria-label="Skill level">
          <p className="training-label">Skill level</p>
          {SKILL_LEVELS.map((level) => (
            <label key={level.value} className="training-option">
              <input
                type="radio"
                name="skill_level"
                value={level.value}
                checked={child.skill_level === level.value}
                onChange={() => setChild((current) => ({ ...current, skill_level: level.value }))}
                required
              />
              <span>
                <strong>{level.label}</strong>
                <small>{level.hint}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Dates and times</legend>
        <p className="form-note">Choose one session on any day your child can come. You can pick one, two or all three days.</p>
        {slots ? (
          <div className="training-days">
            {groupByDay(slots).map((day) => (
              <div key={day.date} role="group" aria-label={formatDay(day.date)}>
                <p className="training-label">{formatDay(day.date)}</p>
                {day.slots.map((slot) => {
                  const available = slot.open && slot.spots_left > 0;
                  return (
                    <label key={slot.id} className={`training-option${available ? "" : " is-off"}`}>
                      <input
                        type="checkbox"
                        checked={picked[day.date] === slot.id}
                        disabled={!available}
                        onChange={(event) => {
                          const on = event.target.checked;
                          setError(null);
                          setPicked((current) => {
                            const next = { ...current };
                            if (on) next[day.date] = slot.id;
                            else delete next[day.date];
                            return next;
                          });
                        }}
                      />
                      <span>
                        <strong>{slotTimes(slot)}</strong>
                        <small className={available ? "training-spots" : undefined}>{spotsText(slot)}</small>
                      </span>
                    </label>
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          <p className="form-note" role="status">
            Loading session times…
          </p>
        )}
      </fieldset>

      <label className="form-checkbox form-checkbox-required">
        <input type="checkbox" checked={guardian} onChange={(event) => setGuardian(event.target.checked)} required />
        <span>
          I am this child&apos;s parent or legal guardian. I understand my child can&apos;t participate
          until I sign both waivers. See our{" "}
          <a href="/assets/NBBL%20Privacy%20Policy.pdf" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
          .
        </span>
      </label>

      <div className="academy-honeypot" aria-hidden="true">
        <label>
          Leave empty
          <input type="text" tabIndex={-1} autoComplete="off" value={botCheck} onChange={(event) => setBotCheck(event.target.value)} data-lpignore="true" data-1p-ignore />
        </label>
      </div>

      {error ? (
        <div className="form-message form-message-error" role="alert">
          {error}
        </div>
      ) : null}
      <button type="submit" className="btn primary" disabled={submitting || !slots}>
        {submitting ? "Signing up…" : "Sign up my child"}
      </button>
    </form>
  );
}
