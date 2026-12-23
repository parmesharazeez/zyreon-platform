"use client";
import { useState, useEffect, useRef, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { FOUNDER } from "@/data/zyreon";
import EmailLink from "@/components/ui/EmailLink";
import { intake } from "@/lib/platform/diagnostic";

const empty = {
  name: "",
  email: "",
  brand: "",
  website: "",
  stage: "",
  bottleneck: "",
  mission: "",
  timeline: "",
};
const steps = [
  "What’s getting in the way?",
  "Tell us about your brand.",
  "How can we reach you?",
];
const hints = [
  "Choose the biggest challenge. We’ll use it to recommend where to start.",
  "A few details will help Parmeshar understand your business.",
  "Your result appears here. Parmeshar can follow up by email.",
];
const concerns = [
  "People don’t see what makes us different",
  "We struggle to publish consistently",
  "Interest isn’t turning into customers",
  "We lose track of leads and follow-ups",
];
const stages = [
  "Launching a new brand or offer",
  "Early traction, sharpening message & trust",
  "Growing team ready to scale pipeline",
  "Established brand ready for a repositioning",
];
const times = [
  "Immediately — ready to move this month",
  "Within the next 30–60 days",
  "Exploring options for next quarter",
];
const fields = [
  ["bottleneck", "stage"],
  ["brand", "website", "mission", "timeline"],
  ["name", "email"],
] as const;

function CopyAddress() {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");
  return (
    <span role="status">
      {status === "manual" ? (
        <span className="select-all">{FOUNDER.email}</span>
      ) : (
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(FOUNDER.email);
              setStatus("copied");
            } catch {
              setStatus("manual");
            }
          }}
        >
          {status === "copied" ? "Copied" : "Copy email"}
        </button>
      )}
    </span>
  );
}

export default function Contact() {
  const [answers, setAnswers] = useState(empty),
    [step, setStep] = useState(0),
    [ready, setReady] = useState(false),
    [saving, busy] = useState(false),
    [error, say] = useState(""),
    [consent, agree] = useState(false);
  const [result, show] = useState<{
    pillarId: string;
    pillarTitle: string;
    firstMoves: string[];
  }>();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const draft = JSON.parse(sessionStorage.getItem("zy-draft") || "null");
        if (
          draft &&
          Date.now() - draft.at < 86400000 &&
          Object.keys(empty).every(
            (k) => typeof draft.answers?.[k] === "string",
          )
        ) {
          setAnswers(draft.answers);
          if (draft.version === 2 && [0, 1, 2].includes(draft.step))
            setStep(draft.step);
        }
      } catch {}
      setReady(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (ready && !result)
      try {
        sessionStorage.setItem(
          "zy-draft",
          JSON.stringify({ answers, step, at: Date.now(), version: 2 }),
        );
      } catch {}
  }, [ready, step, answers, result]);
  function move(to: number) {
    say("");
    setStep(to);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "instant" });
    });
  }
  function change(key: keyof typeof empty, value: string) {
    setAnswers((v) => ({ ...v, [key]: value }));
    say("");
  }
  function input(
    key: keyof typeof empty,
    label: string,
    autoComplete?: string,
  ) {
    const common = {
      className: "field",
      id: "f-" + key,
      required: key !== "website",
      autoComplete,
      value: answers[key],
      maxLength: (
        {
          name: 120,
          brand: 160,
          mission: 4000,
          email: 254,
          website: 400,
        } as Record<string, number>
      )[key],
      onChange: (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >,
      ) => change(key, e.currentTarget.value),
    };
    return (
      <label className="q-field">
        {label}
        {key === "mission" ? (
          <textarea {...common} rows={3} placeholder="We help…" />
        ) : key === "stage" || key === "timeline" ? (
          <select {...common}>
            <option value="">Choose one</option>
            {(key === "stage" ? stages : times).map((v, i) => (
              <option key={v} value={v}>
                {
                  (key === "stage"
                    ? [
                        "Getting ready to launch",
                        "Finding our first customers",
                        "Growing an existing business",
                        "Repositioning an established brand",
                      ]
                    : ["This month", "In 30–60 days", "Next quarter or later"])[
                    i
                  ]
                }
              </option>
            ))}
          </select>
        ) : (
          <input {...common} type={key === "email" ? "email" : "text"} />
        )}
      </label>
    );
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (saving || !ready) return;
    const bad = fields[step].find(
      (k) => !intake.shape[k].safeParse(answers[k].trim()).success,
    );
    if (bad) {
      say(
        bad === "email"
          ? "Check your email address."
          : "Please complete this field.",
      );
      document.getElementById("f-" + bad)?.focus();
      return;
    }
    if (step < 2) {
      move(step + 1);
      return;
    }
    if (!consent) {
      say("Confirm consent to continue.");
      return;
    }
    busy(true);
    say("");
    try {
      const payload = intake.parse({
        ...answers,
        email: answers.email.trim(),
        consent,
      });
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        say(data.error || "Please try again.");
        return;
      }
      try {
        sessionStorage.removeItem("zy-draft");
      } catch {}
      if (data.link) {
        window.location.replace(data.link);
        return;
      }
      show(data.recommendation);
    } catch {
      say(
        "We couldn’t save your answers. Check your connection and try again.",
      );
    } finally {
      busy(false);
    }
  }
  if (result)
    return (
      <section className="question report">
        <p className="eyeline">Local preview · Answers not saved</p>
        <h1>{result.pillarTitle}</h1>
        <ol className="my-6 list-decimal pl-5">
          {result.firstMoves.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ol>
        <Link className="btn" href={"/services#" + result.pillarId}>
          Explore this service <ArrowRight size={16} />
        </Link>
      </section>
    );
  return (
    <section className="question">
      <div className="q-caption">
        <span>Brand diagnostic</span>
        <span>Step {step + 1} of 3</span>
      </div>
      <div className="q-progress" aria-hidden>
        {steps.map((s, i) => (
          <span key={s} className={step >= i ? "filled" : ""} />
        ))}
      </div>
      <h1 ref={heading} tabIndex={-1}>
        {steps[step]}
      </h1>
      <p>{hints[step]}</p>
      <form onSubmit={submit}>
        <fieldset disabled={saving || !ready} key={step}>
          {step === 0 && (
            <>
              <div
                className="choices"
                role="radiogroup"
                aria-label="Main challenge"
              >
                {intake.shape.bottleneck.options.map((option, i) => (
                  <label
                    key={option}
                    className={
                      "choice " +
                      (answers.bottleneck === option ? "choice--active" : "")
                    }
                  >
                    <input
                      required
                      type="radio"
                      name="challenge"
                      checked={answers.bottleneck === option}
                      onChange={() => change("bottleneck", option)}
                    />
                    {concerns[i]}
                  </label>
                ))}
              </div>
              {input("stage", "Where is your business today?")}
            </>
          )}
          {step === 1 && (
            <>
              {input("brand", "Brand name", "organization")}
              {input("website", "Website or LinkedIn (optional)", "url")}
              {input("mission", "Who do you help, and how?")}
              {input("timeline", "When would you like to start?")}
            </>
          )}
          {step === 2 && (
            <>
              {input("name", "Your name", "name")}
              {input("email", "Email address", "email")}
              <label className="consent">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => agree(e.target.checked)}
                />
                <span>
                  I agree to Zyreon storing my answers and contacting me about
                  this enquiry.{" "}
                  <Link href="/privacy" className="underline" target="_blank">
                    Privacy policy
                  </Link>
                </span>
              </label>
            </>
          )}
          {error && <p role="alert">{error}</p>}
          <div className="q-bottom">
            {step > 0 ? (
              <button
                type="button"
                className="textlink"
                onClick={() => move(step - 1)}
              >
                <ArrowLeft size={17} /> Back
              </button>
            ) : (
              <span>About 3 minutes</span>
            )}
            <button type="submit" className="btn">
              {saving
                ? "Saving…"
                : step === 2
                  ? "See my diagnostic"
                  : "Continue"}{" "}
              <ArrowRight size={16} />
            </button>
          </div>
        </fieldset>
      </form>
      <div className="q-contact">
        <EmailLink>
          <Mail size={16} /> Email Parmeshar instead
        </EmailLink>
        <CopyAddress />
      </div>
    </section>
  );
}
