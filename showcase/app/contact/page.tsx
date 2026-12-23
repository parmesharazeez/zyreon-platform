import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import EmailLink from "@/components/ui/EmailLink";
import CopyAddress from "@/components/ui/CopyAddress";
import { FOUNDER } from "@/data/zyreon";

export const metadata = { title: "Contact Parmeshar | Zyreon" };
export default function Contact() {
  return (
    <section className="signpage">
      <div className="signbox">
        <p className="eyeline">Start a project</p>
        <h1>Talk to Parmeshar</h1>
        <p>
          Tell me what you’re building, who it’s for and where you’re stuck. A
          few lines are enough.
        </p>
        <EmailLink className="btn">
          Email Parmeshar <ArrowUpRight size={17} />
        </EmailLink>
        <div className="q-contact">
          <span className="select-all">{FOUNDER.email}</span>
          <CopyAddress />
        </div>
        <p className="signhelp">
          The button opens Gmail in a new tab. You can also copy the address
          into your email app.
        </p>
        <Link href="/diagnostic" className="textlink">
          Find your starting point <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
