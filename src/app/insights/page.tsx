import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { INSIGHTS } from '@/data/zyreon';

export const metadata = {
  title: 'Journal — Brand, Trust & Growth | Zyreon',
  description:
    'Essays on brand positioning, creative direction, founder-led storytelling, and building growth systems that transform lives.',
};

export default function InsightsPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="label">Journal</p>
          <h1>
            Notes on brand, <span className="serif-em">trust</span>, and meaningful growth.
          </h1>
          <p className="lead">
            Thinking on positioning, founder-led creative, and building marketing systems that genuinely serve people.
          </p>
        </div>
      </section>

      <section className="band band--tight band--seam">
        <div className="wrap">
          <div className="posts">
            {INSIGHTS.map((post) => (
              <Link className="post" href={`/insights/${post.slug}`} key={post.slug}>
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
