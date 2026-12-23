"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HIDE_ANNOUNCEMENT_BANNER, HIDE_NOV_OPEN_HOUSE } from "@/lib/site-flags";

const ACADEMY_BAR_LONG_OPEN_HOUSE =
  "Shooting & Scoring Academy · Grades 6–9 · Open House Nov 19–21 · $30 intro class";
const ACADEMY_BAR_LONG_ENROLLING =
  "Shooting & Scoring Academy · Grades 6–9 · Now enrolling";
const ACADEMY_BAR_SHORT_OPEN_HOUSE = "Academy Open House · Nov 19–21";
const ACADEMY_BAR_SHORT_ENROLLING = "Shooting & Scoring Academy";

const LINKS: Array<{ href: string; label: string; external?: boolean }> = [
  { href: "https://academy.nobackboard.com/", label: "Academy", external: true },
  { href: "/training", label: "Youth Training" },
  { href: "/#book", label: "Train Your Team" },
  { href: "/#showcases", label: "Showcases" },
  { href: "/#difference", label: "The NBBL Difference" },
  { href: "/#fundraiser", label: "Fundraising" },
  { href: "/#gym", label: "The Gym" },
  { href: "/#creators", label: "Creators" },
  { href: "/#why", label: "About" },
  { href: "/waivers", label: "Waivers" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  function closeNav() {
    setOpen(false);
  }

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header>
      <div className="shell nav">
        <div className="brand">
          <Link href="/" aria-label="NBBL Gilbert home">
            <Image
              src="/assets/logo.png"
              alt=""
              width={80}
              height={80}
              className="brand-logo"
              priority
            />
          </Link>
          <a
            href="https://nobackboard.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="NBBL"
          >
            <Image
              src="/assets/nbbl-logo.webp"
              alt="NBBL"
              width={80}
              height={80}
              className="brand-nbbl-logo"
              priority
            />
          </a>
        </div>
        <nav
          id="site-menu"
          className={`navlinks${open ? " open" : ""}`}
          aria-label="Main navigation"
        >
          {LINKS.map((link) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeNav}
              >
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href} onClick={closeNav}>
                {link.label}
              </Link>
            ),
          )}
          <p className="nav-meta">Gilbert, Arizona · NOW OPEN!</p>
        </nav>
        <Link className="btn primary navcta" href="/#book">
          Book Your Team →
        </Link>
        <button
          className={`menu${open ? " is-open" : ""}`}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((current) => !current)}
        >
          <span />
          <span />
        </button>
      </div>
      {!HIDE_ANNOUNCEMENT_BANNER ? (
        <a
          className="academy-bar"
          href="https://academy.nobackboard.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="ab-new">New</span>
          <span className="ab-long">
            {HIDE_NOV_OPEN_HOUSE ? ACADEMY_BAR_LONG_ENROLLING : ACADEMY_BAR_LONG_OPEN_HOUSE}
          </span>
          <span className="ab-short">
            {HIDE_NOV_OPEN_HOUSE ? ACADEMY_BAR_SHORT_ENROLLING : ACADEMY_BAR_SHORT_OPEN_HOUSE}
          </span>
          <span className="ab-go">Register →</span>
        </a>
      ) : null}
    </header>
  );
}
