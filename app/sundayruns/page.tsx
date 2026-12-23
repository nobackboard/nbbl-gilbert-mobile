import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getAzExclusiveHoopsWaivers } from "@/lib/waivers";

const QUESTIONS_EMAIL = "members@nobackboard.com";
const UHOOP_ACTION_ALT = "Men playing basketball on the UHoop";

export const metadata: Metadata = {
  title: "Sunday Runs waivers",
  description:
    "Complete the adult liability waiver and adult media release waiver to participate in Sunday Runs at No Backboard Basketball Gym.",
  alternates: {
    canonical: "/sundayruns",
  },
};

const STEPS = [
  {
    step: 1,
    label: "Adult Liability Waiver (NBBG-WAIVER #1A)",
    key: "liability" as const,
    action: "Sign liability waiver",
  },
  {
    step: 2,
    label: "Adult Media Release Waiver (NBBG-WAIVER #2A)",
    key: "media" as const,
    action: "Sign media release waiver",
  },
];

export default function SundayRunsPage() {
  const waivers = getAzExclusiveHoopsWaivers();

  return (
    <>
      <Header />
      <main className="waivers-page sunday-runs-page">
        <div className="shell">
          <div className="sunday-runs-intro">
            <div className="sunday-runs-intro-copy">
              <p className="chapter-kicker">No Backboard Basketball Gym</p>
              <h1 className="display">Sunday Runs.</h1>
              <div
                className="sunday-runs-details"
                role="group"
                aria-label="Event details"
              >
                <p className="sunday-runs-detail-line">
                  <span className="sunday-runs-detail-label">When</span>
                  Sunday, December 27, 2026 · 2:00 PM – 6:00 PM
                </p>
                <p className="sunday-runs-detail-line">
                  <span className="sunday-runs-detail-label">Who</span>
                  18+ · Competitive hoopers preferred
                </p>
                <p className="sunday-runs-detail-line">
                  <span className="sunday-runs-detail-label">Registration</span>
                  Closes 12:00 PM Sunday
                </p>
              </div>
            </div>
            <figure className="sunday-runs-uhoop-photo">
              <Image
                src="/assets/sundayruns-uhoop-action.jpg"
                alt={UHOOP_ACTION_ALT}
                width={1076}
                height={716}
                sizes="(min-width: 900px) 38vw, 100vw"
                className="sunday-runs-uhoop-img"
              />
            </figure>
          </div>
          <p className="lead">
            Complete both waivers below before you check in for Sunday Runs.
          </p>
          <div
            className="az-signup-callout"
            role="note"
            aria-label="Waiver team field instructions"
          >
            <p className="az-signup-callout-line">
              On both waivers, find the field &quot;Team / organization, if any&quot;.
            </p>
            <p className="az-signup-callout-enter">
              Enter &quot;Sunday Runs&quot;.
            </p>
          </div>
          <ol className="waiver-list az-waiver-steps">
            {STEPS.map(({ step, label, key, action }) => {
              const waiver = waivers[key];
              return (
                <li className="waiver-card az-waiver-step" key={waiver.id}>
                  <p className="az-step-kicker">Step {step}</p>
                  <h2>{label}</h2>
                  <a
                    className="btn primary az-waiver-btn"
                    href={waiver.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {action} →
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </li>
              );
            })}
          </ol>
          <p className="form-note">
            Questions? Email{" "}
            <a href={`mailto:${QUESTIONS_EMAIL}`}>{QUESTIONS_EMAIL}</a>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}