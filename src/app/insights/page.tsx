import { Heading } from "@/components/agency/Studio";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/data/zyreon";

export const metadata = {
  title: "Journal — Brand, Trust & Growth | Zyreon",
  description:
    "Essays on brand positioning, creative direction, founder-led storytelling, and building growth systems that transform lives.",
};

export default function InsightsPage() {
  return (
    <>
      <Heading
        label="Journal"
        lead="Practical ideas on brand, storytelling and finding customers."
      >
        Notes from the <em>studio.</em>
      </Heading>{" "}
      <section className="band band--tight band--seam">
        <div className="wrap">
          <div className="posts">
            {INSIGHTS.map((post) => (
              <Link
                className="post"
                href={`/insights/${post.slug}`}
                key={post.slug}
              >
                <span className="post__date">{post.date}</span>
                <div>
                  <h3>{post.title}</h3>
                  <p>{post.summary}</p>
                </div>
                <span className="post__arrow" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
