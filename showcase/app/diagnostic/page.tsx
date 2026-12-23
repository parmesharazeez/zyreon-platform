"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import EmailLink from "@/components/ui/EmailLink";
import CopyAddress from "@/components/ui/CopyAddress";

const recommendations = [
  [
    "People don’t see what makes us different",
    "Brand strategy",
    "Write a one-sentence promise for one audience. Show it to three potential customers and ask each to explain your offer in their own words.",
    "brand",
  ],
  [
    "We struggle to publish consistently",
    "Creative content",
    "Start with a question your customers ask all the time. Answer it in a weekly series and use the replies to choose your next topic.",
    "media",
  ],
  [
    "Interest isn’t turning into customers",
    "Customer growth",
    "Follow the path from your most popular post to a booked call. Remove one unnecessary step and track how many people complete the journey.",
    "growth",
  ],
  [
    "We lose track of leads and follow-ups",
    "Customer growth",
    "Put every open enquiry in one list. Give each conversation an owner, a next step and a date to follow up.",
    "growth",
  ],
];

export default function Diagnostic() {
  const [choice, setChoice] = useState<number>();
  const result = choice === undefined ? null : recommendations[choice];
  return (
    <section className="question">
      <p className="eyeline">Brand diagnostic</p>
      <h1>What’s getting in the way?</h1>
      <p>
        Choose your biggest challenge for a first step you can try today. Your
        answer stays in this tab.
      </p>
      <fieldset className="choices">
        <legend className="sr-only">Main challenge</legend>
        {recommendations.map(([label], i) => (
          <label
            key={label}
            className={"choice" + (choice === i ? " choice--active" : "")}
          >
            <input
              type="radio"
              name="challenge"
              checked={choice === i}
              onChange={() => setChoice(i)}
            />
            {label}
          </label>
        ))}
      </fieldset>
      <div aria-live="polite">
        {result && (
          <div className="my-6 rounded-2xl bg-slate-50 p-6">
            <h2 className="text-2xl">{result[1]}</h2>
            <p className="my-4 text-base">{result[2]}</p>
            <Link className="textlink" href={"/services#" + result[3]}>
              Explore this service <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
      <div className="q-contact">
        {result ? (
          <EmailLink className="btn">
            <Mail size={16} />
            Email Parmeshar <ArrowUpRight size={16} />
          </EmailLink>
        ) : (
          <EmailLink>
            <Mail size={16} /> Email Parmeshar instead
          </EmailLink>
        )}
        <CopyAddress />
      </div>
    </section>
  );
}
