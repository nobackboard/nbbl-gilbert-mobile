import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TrainingForm from "@/components/forms/TrainingForm";
import { TRAINING_PAY_LINK } from "@/lib/training";
import { getMinorWaivers } from "@/lib/waivers";

const DESCRIPTION =
  "Youth basketball training at No Backboard Basketball Gym in Gilbert, AZ. December 28–30, 1 PM to 4 PM, ages 11–17. Pay what you feel it's worth.";

export const metadata: Metadata = {
  title: "Youth Training Sessions",
  description: DESCRIPTION,
  alternates: { canonical: "/training" },
  openGraph: {
    title: "Youth Training Sessions | December 28–30",
    description: DESCRIPTION,
    url: "/training",
    type: "website",
    images: [{ url: "/assets/youth-training-flyer-v2.jpg", width: 1672, height: 941, alt: "Youth Training Sessions flyer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Youth Training Sessions | December 28–30",
    description: DESCRIPTION,
    images: ["/assets/youth-training-flyer-v2.jpg"],
  },
};

export default function TrainingPage() {
  return (
    <>
      <Header />
      <main className="waivers-page training-page">
        <div className="shell">
          <div className="training-intro">
            <div>
              <p className="chapter-kicker">No Backboard Basketball Gym</p>
              <h1 className="display">
                Youth <span>Training Sessions</span>
              </h1>
              <p className="training-when">December 28–30 · 1 PM – 4 PM</p>
              <p className="lead">
                Ball handling, finishing, shooting and organized scrimmages with
                Coach LT and Coach Z. Pay what you feel these first sessions are
                worth.
              </p>
              <a className="btn primary" href="#sign-up">
                Sign up your child
              </a>
            </div>
            <Image
              src="/assets/youth-training-gym.jpg"
              alt="Player going up to score on the UHoop at the No Backboard Basketball Gym"
              width={1120}
              height={1040}
              sizes="(min-width: 900px) 44vw, 100vw"
              className="training-photo"
              priority
            />
          </div>

          <dl className="training-facts">
            <div>
              <dt>Ages</dt>
              <dd>Designed for 11 to 17</dd>
            </div>
            <div>
              <dt>Sessions</dt>
              <dd>One a day, 3 hours, up to 20 kids</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>
                Eduprize High School Gym
                <br />
                1383 E Baseline Rd, Gilbert, AZ 85233
              </dd>
            </div>
            <div>
              <dt>Registration closes</dt>
              <dd>Monday, December 28 at 10:00 AM</dd>
            </div>
          </dl>

          <section id="sign-up" className="training-signup" aria-labelledby="sign-up-title">
            <h2 id="sign-up-title" className="display">
              Sign up
            </h2>
            <TrainingForm waivers={getMinorWaivers()} />
          </section>

          <section id="pay" className="training-pay" aria-labelledby="pay-title">
            <h2 id="pay-title" className="display">
              Pay what you feel
            </h2>
            <p className="lead">
              There&apos;s no set price for these first sessions. Pay what you
              feel they&apos;re worth to you and your child.
            </p>
            {TRAINING_PAY_LINK ? (
              <a className="btn outline" href={TRAINING_PAY_LINK} target="_blank" rel="noopener noreferrer">
                Pay with PayPal
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            ) : null}
          </section>

          <p className="form-note">
            Questions? Email{" "}
            <a href="mailto:members@nobackboard.com">members@nobackboard.com</a>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
