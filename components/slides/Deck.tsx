"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

const TOTAL = 3;

function TrashMark({ size = 26 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="18" fill="#8c491a" />
      <path
        d="M18 22h28M26 22v-4h12v4M22 22l2 26h16l2-26"
        fill="none"
        stroke="#f5ead8"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={direction === "left" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"} />
    </svg>
  );
}

function FullscreenIcon({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {active ? (
        <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
      ) : (
        <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
      )}
    </svg>
  );
}

const SLIDES = [
  {
    id: "problem",
    className: "slide-problem",
    content: (
      <>
        <div className="slide-split">
          <div>
            <p className="deck-kicker">01 / Problem &amp; background</p>
            <h1 className="deck-title">One item. One bin decision. Most people just guess.</h1>
            <p className="deck-sub">
              In Indonesia, useful waste routes are split between waste banks (bank sampah), 3R
              facilities (TPS 3R), scrap collectors, and hazardous drop-offs (B3). Everyday bins at
              home and school rarely explain what goes where.
            </p>
          </div>
          <ul className="deck-points">
            <li>
              <strong>“Plastic” is too broad to sort by.</strong> A clean PET bottle, a thin cup,
              and a multilayer sachet look similar, but a waste bank usually only wants the bottle.
            </li>
            <li>
              <strong>Condition changes the rule.</strong> Dry cardboard goes to recycling. Greasy
              paper, used tissue, and broken glass belong in wrapped residual waste.
            </li>
            <li>
              <strong>One bad guess ruins a batch.</strong> Tossing food-stained packaging or a
              loose battery into a recycling sack contaminates the clean material around it.
            </li>
          </ul>
        </div>
        <p className="deck-callout">
          Sorting breaks down at the moment someone is holding one item and does not know the rule.
        </p>
      </>
    ),
  },
  {
    id: "solution",
    className: "slide-solution",
    content: (
      <>
        <p className="deck-kicker">02 / Project goal &amp; solution</p>
        <h2 className="deck-title">Photo in. Practical sorting steps out.</h2>
        <p className="deck-sub">
          <strong>Goal:</strong> Give students and households a fast, honest answer on what one
          waste item is and where it goes in Indonesia, with no login and no stored photos.
        </p>
        <div className="deck-steps">
          <div className="deck-step">
            <span className="deck-step-num">1</span>
            <h3>Scan one item</h3>
            <p>
              Take a photo or upload an image in the browser. It compresses on your device and is
              never saved to a database.
            </p>
          </div>
          <div className="deck-step">
            <span className="deck-step-num">2</span>
            <h3>AI reads, rules decide</h3>
            <p>
              Gemini picks from 37 fixed item types and 13 materials. A separate rules engine writes
              the disposal steps, so the model cannot make up advice.
            </p>
          </div>
          <div className="deck-step">
            <span className="deck-step-num">3</span>
            <h3>Sort or flag it</h3>
            <p>
              Get the waste stream and local options (waste bank, TPS 3R, B3 drop-off, or
              residual), then mark whether the scan was right.
            </p>
          </div>
        </div>
        <p className="deck-note">
          Unclear or multi-item photos are rejected instead of guessed. Works in English and
          Indonesian.
        </p>
      </>
    ),
  },
  {
    id: "rubric",
    className: "slide-rubric",
    content: (
      <>
        <p className="deck-kicker">03 / Personal success rubric &amp; action plan</p>
        <h2 className="deck-title">How we grade the build, and what comes next.</h2>
        <div className="deck-columns">
          <div className="deck-col">
            <h3 className="deck-col-title">Personal success rubric</h3>
            <ul className="deck-points is-compact">
              <li>
                <strong>Fast &amp; private:</strong> A scan finishes in under 10 seconds on a phone
                browser, requires no account, and stores zero photos.
              </li>
              <li>
                <strong>Safe guidance:</strong> Covers 37 everyday items across 8 streams in EN and
                ID, and rejects bad photos rather than guessing.
              </li>
              <li>
                <strong>Real accuracy:</strong> Reaches at least 80% “correct” user feedback across
                25+ real test scans from classmates and home use.
              </li>
            </ul>
          </div>
          <div className="deck-col">
            <h3 className="deck-col-title">Action plan</h3>
            <ol className="deck-plan">
              <li>
                <span className="deck-plan-tag">Done</span>
                <div>
                  <strong>Built &amp; shipped:</strong> Deployed the scanner, Indonesia rules
                  engine, bilingual UI, leaderboard, and insights at trashdex.vercel.app.
                </div>
              </li>
              <li>
                <span className="deck-plan-tag">Now</span>
                <div>
                  <strong>Class &amp; home trial:</strong> Scan everyday trash with classmates until
                  common items hit 5 feedback responses and rank on the confusion list.
                </div>
              </li>
              <li>
                <span className="deck-plan-tag">Next</span>
                <div>
                  <strong>Tighten weak spots:</strong> Review items flagged wrong, refine rules for
                  tricky items like cups and sachets, and add school bin notes.
                </div>
              </li>
            </ol>
          </div>
        </div>
        <p className="deck-callout">
          Live app: <Link href="/">trashdex.vercel.app</Link>
        </p>
      </>
    ),
  },
];

export function Deck() {
  const [index, setIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);

  const next = useCallback(() => setIndex((current) => Math.min(TOTAL - 1, current + 1)), []);
  const prev = useCallback(() => setIndex((current) => Math.max(0, current - 1)), []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen can be blocked by the browser; the deck still works.
    }
  }, []);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stageRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    function onFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (
        (event.key === " " || event.key === "Enter") &&
        target?.closest("button, a, input, textarea")
      ) {
        return;
      }

      switch (event.key) {
        case "ArrowRight":
        case "ArrowDown":
        case " ":
        case "PageDown":
        case "Enter":
          event.preventDefault();
          next();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
        case "Backspace":
          event.preventDefault();
          prev();
          break;
        case "Home":
          event.preventDefault();
          setIndex(0);
          break;
        case "End":
          event.preventDefault();
          setIndex(TOTAL - 1);
          break;
        case "f":
        case "F":
          event.preventDefault();
          void toggleFullscreen();
          break;
        default:
          break;
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, toggleFullscreen]);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") touchStart.current = event.clientX;
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch" || touchStart.current === null) return;
    const delta = event.clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta < 0) next();
    else prev();
  }

  const slide = SLIDES[index];

  return (
    <div className="deck" role="region" aria-label="TrashDex pitch deck">
      <header className="deck-top">
        <span className="deck-brand">
          <TrashMark />
          TrashDex
        </span>
        <span className="deck-tag">Pitch</span>
      </header>

      <div
        className="deck-stage"
        ref={stageRef}
        tabIndex={-1}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <section
          key={slide.id}
          className={`deck-slide ${slide.className}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`Slide ${index + 1} of ${TOTAL}`}
        >
          {slide.content}
        </section>
      </div>

      <footer className="deck-footer">
        <span className="deck-counter">
          {String(index + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
        </span>
        <div className="deck-controls">
          <button
            type="button"
            className="deck-btn"
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous slide"
          >
            <Chevron direction="left" />
          </button>
          <button
            type="button"
            className="deck-btn"
            onClick={next}
            disabled={index === TOTAL - 1}
            aria-label="Next slide"
          >
            <Chevron direction="right" />
          </button>
          <button
            type="button"
            className="deck-btn"
            onClick={() => void toggleFullscreen()}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            aria-pressed={isFullscreen}
          >
            <FullscreenIcon active={isFullscreen} />
          </button>
        </div>
      </footer>

      <div className="deck-progress" aria-hidden="true">
        <span style={{ width: `${((index + 1) / TOTAL) * 100}%` }} />
      </div>

      <p className="sr-only" aria-live="polite">
        Slide {index + 1} of {TOTAL}
      </p>
    </div>
  );
}