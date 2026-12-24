import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TrainingForm from "@/components/forms/TrainingForm";
import { TRAINING_PAY_LINK } from "@/lib/training";
import { getMinorWaivers } from "@/lib/waivers";

const DESCRIPTION =
  "Youth basketball training at No Backboard Basketball Gym in Gilbert, AZ. December 28–30, 1:00 PM to 4:00 PM. 7th and 8th grades only. Free plus a donation of any size.";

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
              <p className="chapter-kicker">No Backboard Basketball Gym · Gilbert, AZ</p>
              <p className="training-grade">7th &amp; 8th Grades Only</p>
              <h1 className="display">
                Youth <span>Training Sessions</span>
              </h1>
              <p className="training-when">December 28–30 · 1:00 PM – 4:00 PM</p>
              <p className="lead">
                Ball handling, finishing, shooting, and organized scrimmages led by Coach LT. Sessions
                are free; bring a donation of any size if you&apos;re able.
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
              <dt>Eligibility</dt>
              <dd>
                <strong className="training-facts-highlight">7th &amp; 8th grades only</strong>
              </dd>
            </div>
            <div>
              <dt>Cost</dt>
              <dd>Free + donation of any size</dd>
            </div>
            <div>
              <dt>Sessions</dt>
              <dd>One per day, 3 hours each · Max 20 youth</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Ball handling · Finishing · Shooting · Organized scrimmages</dd>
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

          <section className="training-trainer" aria-labelledby="trainer-title">
            <p className="offer-kicker">Featured trainer</p>
            <h2 id="trainer-title" className="display">
              Coach LT
            </h2>
            <div className="training-trainer-card">
              <div className="training-trainer-photo">
                <Image
                  src="/assets/coach-lt.jpg"
                  alt="Coach LT, Lawrence J. Taylor Jr., holding a basketball in a white NBBL UHoop t-shirt"
                  width={1000}
                  height={1000}
                  sizes="(min-width: 700px) 280px, min(72vw, 320px)"
                  className="training-trainer-image"
                />
              </div>
              <div className="training-trainer-copy">
                <p className="training-trainer-legal">Lawrence J. Taylor Jr.</p>
                <p className="training-trainer-org">
                  Real Grind Hoops ·{" "}
                  <a href="https://www.instagram.com/impossible_lt/" target="_blank" rel="noopener noreferrer">
                    @impossible_lt
                    <span className="sr-only"> on Instagram (opens in new tab)</span>
                  </a>
                </p>
                <ul className="training-trainer-creds">
                  <li>NBA / WNBA / Pro Skills Coach</li>
                  <li>Speaker · Mentor</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="sign-up" className="training-signup" aria-labelledby="sign-up-title">
            <h2 id="sign-up-title" className="display">
              Sign up
            </h2>
            <p className="lead training-signup-note">
              Open to <strong>7th and 8th graders</strong> only. Registration closes Monday, December
              28 at 10:00 AM.
            </p>
            <TrainingForm waivers={getMinorWaivers()} />
          </section>

          <section id="pay" className="training-pay" aria-labelledby="pay-title">
            <h2 id="pay-title" className="display">
              Free + donation
            </h2>
            <p className="lead">
              There&apos;s no set fee for these sessions. They&apos;re free to attend. If you&apos;re
              able, you can leave a donation of any size.
            </p>
            {TRAINING_PAY_LINK ? (
              <a className="btn outline" href={TRAINING_PAY_LINK} target="_blank" rel="noopener noreferrer">
                Donate with PayPal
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