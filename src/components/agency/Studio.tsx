import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const services = [
  {
    id: "brand",
    name: "Brand strategy",
    art: "brand",
    summary:
      "Put what makes your brand different into words your customers use.",
    deliverables: [
      "Customer and competitor research",
      "Positioning and messaging guide",
      "Homepage copy and brand voice",
    ],
    example: "A homepage with a clear promise",
    challenge:
      "A founder has a strong product, but visitors leave without understanding who it helps.",
    solution:
      "Lead with a problem customers recognise. Show how the product fits into their day, back the claim with evidence and offer one way to try it.",
    measure: "Can a new visitor explain the offer after one read?",
  },
  {
    id: "media",
    name: "Creative content",
    art: "creative",
    summary:
      "Turn your expertise into stories people want to read, watch and share.",
    deliverables: [
      "Interviews and editorial planning",
      "Social posts, videos and newsletters",
      "A monthly calendar with approvals",
    ],
    example: "One conversation, a month of ideas",
    challenge:
      "A busy founder wants to publish regularly but has little time to write.",
    solution:
      "Record a conversation around four customer questions. Use the most useful answers to write a series of posts, a short video script and a newsletter in the founder’s voice.",
    measure: "Which stories prompt questions from potential customers?",
  },
  {
    id: "growth",
    name: "Customer growth",
    art: "growth",
    summary:
      "Give interested people a clear path from their first visit to a conversation.",
    deliverables: [
      "Landing pages and enquiry forms",
      "Lead tracking and personal follow-ups",
      "Monthly reports and next experiments",
    ],
    example: "A simpler path to a first call",
    challenge:
      "Enquiries arrive through several channels and good conversations go quiet.",
    solution:
      "Bring the enquiries into one pipeline. Give each a next step, a date and someone to follow up. Link booked calls back to the original enquiry.",
    measure:
      "How many enquiries become booked calls, and where do people drop off?",
  },
];
export function Art({ art }: { art: string }) {
  return (
    <div className="art">
      <Image
        src={"/assets/" + art + ".webp"}
        alt=""
        width={1080}
        height={810}
        unoptimized
      />
    </div>
  );
}
export function Heading({
  label,
  children,
  lead,
}: {
  label: string;
  children: React.ReactNode;
  lead: string;
}) {
  return (
    <header className="intro frame">
      <p className="eyeline">{label}</p>
      <h1>{children}</h1>
      <p>{lead}</p>
    </header>
  );
}
export function Start() {
  return (
    <section className="closer frame">
      <h2>
        Where should you <em>start?</em>
      </h2>
      <p>
        {process.env.NEXT_PUBLIC_SHOWCASE === "1"
          ? "Choose your biggest challenge and get a practical first step."
          : "Tell us about your brand and get a recommendation in about three minutes."}
      </p>
      <Link href="/diagnostic" className="btn">
        Start my diagnostic <ArrowRight size={18} />
      </Link>
    </section>
  );
}
export function Overview() {
  return (
    <section className="frame chapter" id="services">
      <div className="chapter-title">
        <h2>What we do</h2>
        <Link href="/services">
          All services <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="triptych">
        {services.map((s) => (
          <Link key={s.id} href={"/services#" + s.id}>
            <Art art={s.art} />
            <h3>
              {s.name}
              <ArrowUpRight size={22} />
            </h3>
            <p>{s.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
