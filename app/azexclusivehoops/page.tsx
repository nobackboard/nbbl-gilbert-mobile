import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getAzExclusiveHoopsWaivers } from "@/lib/waivers";

const QUESTIONS_EMAIL = "members@nobackboard.com";

export const metadata: Metadata = {
  title: "AZ Exclusive Hoops open run waivers",
  description:
    "Complete the adult liability waiver and adult media release waiver to participate in the NBBL / AZ Exclusive Hoops open run.",
  alternates: {
    canonical: "/azexclusivehoops",
  },
};

const STEPS = [
  {
    step: 1,
    label: "Adult Liability Waiver",
    key: "liability" as const,
    action: "Sign liability waiver",
  },
  {
    step: 2,
    label: "Adult Media Release Waiver",
    key: "media" as const,
    action: "Sign media release waiver",
  },
];

export default function AzExclusiveHoopsPage() {
  const waivers = getAzExclusiveHoopsWaivers();

  return (
    <>
      <Header />
      <main className="waivers-page az-exclusive-hoops-page">
        <div className="shell">
          <p className="chapter-kicker">NBBL Gilbert</p>
          <h1 className="display">NBBL / AZ Exclusive Hoops open run.</h1>
          <p className="lead">
            Complete both waivers below to participate in the open run.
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
              Enter &quot;AZ Exclusive Hoops&quot;.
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