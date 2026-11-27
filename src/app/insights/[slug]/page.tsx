import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { INSIGHTS } from '@/data/zyreon';

export function generateStaticParams() {
  return INSIGHTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = INSIGHTS.find((item) => item.slug === slug);
  if (!post) return { title: 'Journal | Zyreon' };
  return {
    title: `${post.title} | Zyreon`,
    description: post.summary,
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = INSIGHTS.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <article>
      <header className="article-head">
        <div className="wrap">
          <p className="label">{post.category}</p>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <span>{post.date}</span>
            <span>&middot;</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </header>

      <section className="article-body band--seam">
        <div className="wrap" style={{ paddingTop: '36px' }}>
          <div className="prose">
            <blockquote>{post.summary}</blockquote>

            {post.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <h2>Key takeaways</h2>
            <ul>
              {post.takeaways.map((takeaway) => (
                <li key={takeaway}>{takeaway}</li>
              ))}
            </ul>
          </div>

          <div className="article-foot">
            <Link className="link-arrow" href="/insights">
              <ArrowLeft size={14} aria-hidden="true" />
              All journal essays
            </Link>
            <Link className="btn btn--accent" href="/contact">
              Start brand diagnostic
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
