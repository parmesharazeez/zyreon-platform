import Journey from "@/components/agency/Journey";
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
      <Journey />
      <Start />
    </>
  );
}
