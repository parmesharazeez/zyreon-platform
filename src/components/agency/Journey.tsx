"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Feather,
  FileText,
  MessageCircle,
  PenLine,
  Target,
  CalendarDays,
} from "lucide-react";

const steps = [
  {
    name: "Diagnostic",
    title: "Find your starting point",
    detail:
      "Tell us where you’re stuck. Get a private recommendation, then pick a time to talk it through with Parmeshar.",
    illustration: <Diagnostic />,
  },
  {
    name: "Proposal",
    title: "Agree on the work",
    detail:
      "Review the scope, timeline and fee before you commit. Once you accept, share your goals and references in your workspace.",
    illustration: <Proposal />,
  },
  {
    name: "Approvals",
    title: "Have the final say",
    detail:
      "Leave a comment on a draft or approve the exact version you want to publish. Your team can see what changed and what’s ready.",
    illustration: <Approval />,
  },
];

function Diagnostic() {
  return (
    <div className="diagnosis">
      <div className="inputs">
        <span>
          <Target />
          Goal
        </span>
        <span>
          <MessageCircle />
          Challenge
        </span>
        <span>
          <CalendarDays />
          Timing
        </span>
      </div>
      <svg
        className="connectors"
        viewBox="0 0 300 72"
        preserveAspectRatio="none"
        fill="none"
      >
        {[
          "M50 0V10C50 50 150 16 150 72",
          "M150 0V72",
          "M250 0V10C250 50 150 16 150 72",
        ].map((d) => (
          <g key={d}>
            <path d={d} stroke="#b2c7ea" />
            <path
              className="signal"
              d={d}
              stroke="currentColor"
              strokeWidth="2"
              pathLength="1"
            />
          </g>
        ))}
      </svg>
      <div className="sample-sheet recommendation">
        <Feather />
        <div>
          <small>Recommended first step</small>Start a weekly Q&amp;A series
        </div>
      </div>
    </div>
  );
}

function Proposal() {
  return (
    <div className="paper-stack">
      <div className="sample-sheet">
        <small>
          <FileText size={16} /> Project proposal
        </small>
        <strong>Weekly Q&amp;A series</strong>
        {[
          "One founder interview",
          "Four short videos",
          "A month of scheduled posts",
        ].map((item) => (
          <div className="scope-item" key={item}>
            <Check size={17} />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function Approval() {
  return (
    <div className="review-stack">
      <div className="sample-sheet">
        <small>
          <PenLine size={16} /> Video script · Version 2
        </small>
        <strong>How do I find my first customer?</strong>
        <div className="script-lines">
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="sample-sheet feedback">
        <MessageCircle size={17} /> Love the new opening.
      </div>
      <span className="signed">
        <Check size={17} />
        Approved
      </span>
    </div>
  );
}

export default function Journey() {
  const [active, setActive] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="process" id="journey" aria-labelledby="journey-heading">
      <div className="frame">
        <h2 id="journey-heading">
          From first call to final <em>sign-off.</em>
        </h2>
        <div
          ref={tabs}
          className="journey-tabs"
          role="tablist"
          aria-label="Project stages"
        >
          {steps.map(({ name }, i) => (
            <button
              key={name}
              role="tab"
              id={"step-" + i}
              aria-selected={i === active}
              aria-controls="stage-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(event) => {
                const next = (
                  {
                    ArrowLeft: (i + steps.length - 1) % steps.length,
                    ArrowRight: (i + 1) % steps.length,
                    Home: 0,
                    End: steps.length - 1,
                  } as Record<string, number>
                )[event.key];
                if (next === undefined) return;
                event.preventDefault();
                setActive(next);
                tabs.current?.querySelectorAll("button")[next].focus();
              }}
            >
              {name}
            </button>
          ))}
          <span
            aria-hidden="true"
            style={{ transform: "translateX(" + active * 100 + "%)" }}
          />
        </div>
        <div
          className="journey-panel"
          role="tabpanel"
          id="stage-panel"
          aria-labelledby={"step-" + active}
        >
          <div className="journey-copy">
            <div key={active}>
              <h3>{steps[active].title}</h3>
              <p>{steps[active].detail}</p>
            </div>
            <Link className="textlink" href="/demo?view=client">
              Try the client workspace <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="journey-stage" ref={stage} aria-hidden="true">
            {steps[active].illustration}
          </div>
        </div>
      </div>
    </section>
  );
}
