import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Art, Heading, services, Start } from "@/components/agency/Studio";
export const metadata = { title: "Services | Zyreon" };
export default function Services() {
  return (
    <>
      <Heading
        label="Services"
        lead="Start with the part of your business that needs the most attention."
      >
        How we can <em>help.</em>
      </Heading>
      <div className="frame">
        {services.map((s) => (
          <section className="spread" id={s.id} key={s.id}>
            <Art art={s.art} />
            <div>
              <h2>{s.name}</h2>
              <p>{s.summary}</p>
              <ul>
                {s.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <Link className="textlink" href={"/case-studies#" + s.id}>
                See an example <ArrowRight size={17} />
              </Link>
            </div>
          </section>
        ))}
      </div>
      <Start />
    </>
  );
}
