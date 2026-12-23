import EmailLink from "@/components/ui/EmailLink";
import { ArrowUpRight } from "lucide-react";
import { FOUNDER } from "@/data/zyreon";
import { Heading, Start } from "@/components/agency/Studio";
export const metadata = { title: "About | Zyreon" };
export default function About() {
  return (
    <>
      <Heading
        label="About Zyreon"
        lead="Zyreon is an independent brand and growth agency based in India. You work directly with Parmeshar, from the first conversation to the final review."
      >
        Meet your <em>partner.</em>
      </Heading>
      <div className="frame">
        <div
          className="lookout"
          role="img"
          aria-label="A lone figure overlooking layers of blue mountain ranges"
        />
        <section className="spread">
          <div>
            <h2>{FOUNDER.fullName}</h2>
            <p>Founder, Zyreon</p>
            <a className="textlink" href={FOUNDER.linkedin}>
              Connect on LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
          <div>
            <p>
              We start by listening to how your customers describe their
              problems. Their words guide what goes on your homepage, the
              stories you tell and the next step you ask people to take.
            </p>
            <p>
              You see the work as it develops. Each month, we look at which
              ideas led to conversations and decide what to try next.
            </p>
            <EmailLink className="textlink">
              {FOUNDER.email} <ArrowUpRight size={16} />
            </EmailLink>
          </div>
        </section>
      </div>
      <Start />
    </>
  );
}
