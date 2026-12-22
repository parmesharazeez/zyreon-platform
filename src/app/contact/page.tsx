"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { FOUNDER } from "@/data/zyreon";
import EmailLink from "@/components/ui/EmailLink";
import { InstagramIcon } from "@/components/ui/SocialIcons";

interface Recommendation {
  pillarId: string;
  pillarTitle: string;
  headline: string;
  rationale: string;
  firstMoves: string[];
}

const TOTAL_STEPS = 7;

export default function ContactAssessmentPage() {
  const [consent, setConsent] = useState(false);
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [recommendation, setRecommendation] = useState<Recommendation | null>(
    null,
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    brand: "",
    website: "",
    stage: "",
    bottleneck: "",
    mission: "",
    timeline: "",
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const draft = JSON.parse(sessionStorage.getItem("zy-draft") || "null");
        if (draft && Date.now() - draft.at < 86400000) {
          setFormData(draft.answers);
          setStep(draft.step);
        }
      } catch {}
      setReady(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (ready && !recommendation)
      try {
        sessionStorage.setItem(
          "zy-draft",
          JSON.stringify({ answers: formData, step, at: Date.now() }),
        );
      } catch {}
  }, [ready, formData, step, recommendation]);
  const updateField = (key: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (error) setError(null);
  };

  const validateStep = (current: number): boolean => {
    switch (current) {
      case 0:
        if (!formData.name.trim()) {
          setError("Add your name to continue.");
          return false;
        }
        return true;
      case 1:
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
          setError("That email address doesn’t look right.");
          return false;
        }
        return true;
      case 2:
        if (!formData.brand.trim()) {
          setError("Share your brand or company name.");
          return false;
        }
        return true;
      case 3:
        if (!formData.stage) {
          setError("Pick the stage that best describes where you are.");
          return false;
        }
        return true;
      case 4:
        if (!formData.bottleneck) {
          setError("Pick the primary growth constraint right now.");
          return false;
        }
        return true;
      case 5:
        if (!formData.mission.trim()) {
          setError(
            "Tell us who you serve and how your work transforms their lives.",
          );
          return false;
        }
        return true;
      case 6:
        if (!formData.timeline) {
          setError("Pick your preferred pace.");
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setError(null);
    if (step < TOTAL_STEPS - 1) {
      setStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    setError(null);
    if (step > 0) setStep((s) => s - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(step)) return;
    if (step < 6) {
      handleNext();
      return;
    }
    if (!consent) {
      setError("Please confirm consent to continue.");
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, consent }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not generate diagnostic.");
        return;
      }
      try {
        sessionStorage.removeItem("zy-draft");
      } catch {}
      if (data.link) {
        window.location.assign(data.link);
        return;
      }
      setRecommendation(data.recommendation);
    } catch {
      setError("Connection failed. Please try submitting again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.target as HTMLElement).tagName !== "TEXTAREA") {
      e.preventDefault();
      if (step < TOTAL_STEPS - 1) handleNext();
    }
  };

  const pct = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="label">Brand &amp; Growth Diagnostic</p>
          <h1>Tell us about the lives you want to transform.</h1>
          <p className="lead">
            Seven quick questions, about three minutes. Get an immediate
            strategic read on what is holding brand trust or growth back—and
            connect directly with {FOUNDER.name}.
          </p>
        </div>
      </section>

      <section className="band band--tight band--seam">
        <div className="wrap">
          {recommendation ? (
            <div className="done">
              <p>
                Preview only. Your answers haven’t been saved to the CRM. Use
                the email link to share them.
              </p>
              <div className="done__mark" aria-hidden="true">
                <Check size={20} strokeWidth={2.5} />
              </div>
              <p className="label">
                Diagnostic read &middot; {formData.brand || formData.name}
              </p>
              <h2 className="done__title" style={{ marginBottom: "16px" }}>
                Start in{" "}
                <span className="hl">{recommendation.pillarTitle}</span>.
              </h2>
              <p className="lead" style={{ marginBottom: "26px" }}>
                {recommendation.rationale}
              </p>

              <div className="p-6 surface-stone mb-8">
                <p className="label" style={{ marginBottom: "12px" }}>
                  First three moves
                </p>
                <ul className="system__list" style={{ marginTop: 0 }}>
                  {recommendation.firstMoves.map((move) => (
                    <li key={move}>{move}</li>
                  ))}
                </ul>
                <div className="mt-5 pt-4 border-t border-[var(--rule)]">
                  <Link
                    href={`/services#${recommendation.pillarId}`}
                    className="link-arrow"
                  >
                    Explore {recommendation.pillarTitle}{" "}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="hero__actions">
                <a
                  className="btn btn--accent"
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    FOUNDER.email,
                  )}&su=${encodeURIComponent(
                    `Zyreon Diagnostic — ${formData.brand || formData.name}`,
                  )}&body=${encodeURIComponent(
                    `Hi ${FOUNDER.name},\n\nI just completed the Zyreon Brand & Growth Diagnostic.\n\nName: ${formData.name}\nBrand: ${formData.brand}\nStage: ${formData.stage}\nPrimary bottleneck: ${formData.bottleneck}\nRecommended starting pillar: ${recommendation.pillarTitle}\nMission: ${formData.mission}\nTimeline: ${formData.timeline}\n`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Send diagnostic to Gmail
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a
                  className="btn btn--ghost"
                  href={FOUNDER.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setRecommendation(null);
                    setStep(0);
                  }}
                  className="form-back"
                >
                  Retake diagnostic
                </button>
              </div>
            </div>
          ) : (
            <div className="contact-grid">
              <div className="form-shell">
                <form
                  onSubmit={handleSubmit}
                  onKeyDown={handleKeyDown}
                  noValidate
                >
                  <div className="progress" aria-live="polite">
                    <span className="progress__bar">
                      <span
                        className="progress__fill"
                        style={{ width: `${pct}%` }}
                      />
                    </span>
                    <span className="progress__count">
                      {step + 1} of {TOTAL_STEPS}
                    </span>
                  </div>

                  {step === 0 && (
                    <div className="step-panel">
                      <h3>What&rsquo;s your name?</h3>
                      <p className="hint">
                        The founder or partner we&rsquo;ll be talking with.
                      </p>
                      <label className="sr-only" htmlFor="f-name">
                        Your name
                      </label>
                      <input
                        className="field"
                        id="f-name"
                        type="text"
                        placeholder="Your name"
                        autoComplete="name"
                        autoFocus
                        value={formData.name}
                        onChange={(e) => updateField("name", e.target.value)}
                      />
                    </div>
                  )}

                  {step === 1 && (
                    <div className="step-panel">
                      <h3>Where should we reply?</h3>
                      <p className="hint">
                        A direct email. No automated drip lists.
                      </p>
                      <label className="sr-only" htmlFor="f-email">
                        Email address
                      </label>
                      <input
                        className="field"
                        id="f-email"
                        type="email"
                        placeholder="you@company.com"
                        autoComplete="email"
                        autoFocus
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                      />
                    </div>
                  )}

                  {step === 2 && (
                    <div className="step-panel">
                      <h3>What&rsquo;s the brand or company?</h3>
                      <p className="hint">
                        Name and link so we can review your current presence.
                      </p>
                      <label className="sr-only" htmlFor="f-brand">
                        Brand name
                      </label>
                      <input
                        className="field"
                        id="f-brand"
                        type="text"
                        placeholder="Brand or company name"
                        autoFocus
                        style={{ marginBottom: "18px" }}
                        value={formData.brand}
                        onChange={(e) => updateField("brand", e.target.value)}
                      />
                      <label className="sr-only" htmlFor="f-site">
                        Website or LinkedIn
                      </label>
                      <input
                        className="field"
                        id="f-site"
                        type="text"
                        placeholder="Website or LinkedIn URL (optional)"
                        value={formData.website}
                        onChange={(e) => updateField("website", e.target.value)}
                      />
                    </div>
                  )}

                  {step === 3 && (
                    <div className="step-panel">
                      <h3>Where is the business today?</h3>
                      <p className="hint">
                        Helps tailor whether we focus on positioning first or
                        scaling distribution.
                      </p>
                      <div
                        className="choices"
                        role="radiogroup"
                        aria-label="Business stage"
                      >
                        {[
                          "Launching a new brand or offer",
                          "Early traction, sharpening message & trust",
                          "Growing team ready to scale pipeline",
                          "Established brand ready for a repositioning",
                        ].map((opt) => (
                          <label
                            key={opt}
                            className={`choice ${formData.stage === opt ? "choice--active" : ""}`}
                          >
                            <input
                              type="radio"
                              name="stage"
                              value={opt}
                              checked={formData.stage === opt}
                              onChange={(e) =>
                                updateField("stage", e.target.value)
                              }
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="step-panel">
                      <h3>Where does growth stall right now?</h3>
                      <p className="hint">
                        Pick the bottleneck that costs you the most momentum.
                      </p>
                      <div
                        className="choices"
                        role="radiogroup"
                        aria-label="Primary bottleneck"
                      >
                        {[
                          "People don’t immediately get what makes us different",
                          "Content feels inconsistent or invisible",
                          "Attention is not converting into clients",
                          "Disconnected tools and scattered follow-up",
                        ].map((opt) => (
                          <label
                            key={opt}
                            className={`choice ${formData.bottleneck === opt ? "choice--active" : ""}`}
                          >
                            <input
                              type="radio"
                              name="bottleneck"
                              value={opt}
                              checked={formData.bottleneck === opt}
                              onChange={(e) =>
                                updateField("bottleneck", e.target.value)
                              }
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 5 && (
                    <div className="step-panel">
                      <h3>
                        How does your work transform people&rsquo;s lives?
                      </h3>
                      <p className="hint">
                        In plain words—who you help and what changes for them
                        because of your product or service.
                      </p>
                      <label className="sr-only" htmlFor="f-mission">
                        Brand impact
                      </label>
                      <textarea
                        className="field"
                        id="f-mission"
                        autoFocus
                        placeholder="We help founders and teams build healthier habits / stronger businesses / real confidence..."
                        value={formData.mission}
                        onChange={(e) => updateField("mission", e.target.value)}
                      />
                    </div>
                  )}

                  {step === 6 && (
                    <div className="step-panel">
                      <h3>When do you want to start building?</h3>
                      <p className="hint">
                        We work in focused sprints with direct founder
                        involvement.
                      </p>
                      <div
                        className="choices"
                        role="radiogroup"
                        aria-label="Timeline"
                      >
                        {[
                          "Immediately — ready to move this month",
                          "Within the next 30–60 days",
                          "Exploring options for next quarter",
                        ].map((opt) => (
                          <label
                            key={opt}
                            className={`choice ${formData.timeline === opt ? "choice--active" : ""}`}
                          >
                            <input
                              type="radio"
                              name="timeline"
                              value={opt}
                              checked={formData.timeline === opt}
                              onChange={(e) =>
                                updateField("timeline", e.target.value)
                              }
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 6 && (
                    <label className="small">
                      <input
                        required
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                      />{" "}
                      I agree to Zyreon storing my answers and contacting me
                      about this enquiry.{" "}
                      <Link href="/privacy" className="underline">
                        Privacy
                      </Link>
                    </label>
                  )}
                  {error && (
                    <div role="alert" className="form-error">
                      {error}
                    </div>
                  )}

                  <div className="form-actions">
                    {step > 0 && (
                      <button
                        type="button"
                        className="form-back inline-flex items-center gap-1.5"
                        onClick={handleBack}
                      >
                        <ArrowLeft size={13} aria-hidden="true" />
                        Back
                      </button>
                    )}

                    {step < TOTAL_STEPS - 1 ? (
                      <button
                        type="button"
                        className="btn"
                        onClick={handleNext}
                      >
                        Continue
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="btn btn--accent"
                        disabled={submitting}
                      >
                        {submitting ? "Building plan…" : "See my diagnostic"}
                      </button>
                    )}

                    <span className="form-note">Press Enter to advance</span>
                  </div>
                </form>
              </div>

              <aside className="contact-side">
                <p className="label">Direct line</p>
                <h2>Founder-led from day one.</h2>
                <p>
                  You don&rsquo;t get handed off to a junior account layer.
                  Every brand diagnostic and engagement is shaped directly with{" "}
                  {FOUNDER.name}.
                </p>

                <ul className="contact-list">
                  <li>
                    <strong>Connect on LinkedIn</strong>
                    <a
                      href={FOUNDER.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1"
                    >
                      linkedin.com/in/parmeshar{" "}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <strong>Instagram</strong>
                    <a
                      href={FOUNDER.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5"
                    >
                      <InstagramIcon size={13} />
                      {FOUNDER.instagramHandle}{" "}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <strong>Email (opens in Gmail)</strong>
                    <EmailLink />
                  </li>
                  <li>
                    <strong>What you get back</strong>A sharp read on whether
                    your constraint is narrative, creative distribution, or
                    pipeline conversion—plus concrete next steps.
                  </li>
                </ul>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
