import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ArrowDown } from "lucide-react";
import { Overview, Start } from "@/components/agency/Studio";

export default function Home() {
  return (
    <>
      <section className="summit">
        <Image
          className="vista"
          src="/assets/horizon.webp"
          alt=""
          fill
          preload
          unoptimized
        />
        <div className="summit-copy">
          <h1>
            Build a brand
            <br />
            people <em>remember.</em>
          </h1>
          <p>
            Zyreon is a founder-led agency helping businesses grow through brand
            strategy, content and design.
          </p>
          <div className="hero-pair">
            <Link className="btn" href="/diagnostic">
              Start a project <ArrowUpRight size={18} />
            </Link>
            <Link className="btn btn--ghost" href="/case-studies">
              Explore our work <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <a
          href="#services"
          className="scroll-cue"
          aria-label="Scroll to services"
        >
          <ArrowDown size={19} />
        </a>
      </section>
      <Overview />
      <section className="process">
        <div className="frame">
          <div>
            <p className="eyeline">Working together</p>
            <h2>
              From first call
              <br />
              to final <em>sign-off.</em>
            </h2>
            <Link className="textlink" href="/demo?view=client">
              Try the client workspace <ArrowUpRight size={17} />
            </Link>
          </div>
          <ol>
            {[
              [
                "Find your starting point",
                "Answer a few questions and get a private recommendation. Choose a time to discuss it with Parmeshar.",
              ],
              [
                "Agree on the work",
                "Review the scope, timeline and fee before you commit. Share your goals and references in your workspace.",
              ],
              [
                "Review and refine",
                "Comment on drafts, approve what goes out and see what changed each month.",
              ],
            ].map(([title, body], i) => (
              <li key={title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Start />
    </>
  );
}
