'use client';

import React, { useState } from 'react';
import { MessageSquare, Heart, Plus } from 'lucide-react';

const COMMUNITY_POSTS = [
  {
    id: '1',
    user: 'Alex Rivera',
    role: 'AI Architect',
    content:
      'Built a two-stage research and verification loop that cut manual spec audits down to minutes. Separating the tool-caller from the critic made all the difference.',
    tags: ['#AIAgents', '#Evals'],
    likes: 124,
    comments: 18,
    type: 'Project',
  },
  {
    id: '2',
    user: 'Sarah Chen',
    role: 'Prompt Engineer',
    content:
      'Sharing a clean 4-part prompt template we tested in the Zyreon AI Lab for extracting consistent JSON schemas from messy inbound customer threads.',
    tags: ['#Prompting', '#JSONSchemas'],
    likes: 89,
    comments: 12,
    type: 'Discussion',
  },
  {
    id: '3',
    user: 'Marcus Thorne',
    role: 'Learner',
    content:
      'Finished the AI Foundations track and caught all three fabricated citations in the Hallucination Hunter mission on the first pass.',
    tags: ['#Milestone', '#Foundations'],
    likes: 45,
    comments: 5,
    type: 'Achievement',
  },
];

const FILTER_MAP: Record<string, string> = {
  Projects: 'Project',
  Discussions: 'Discussion',
  Achievements: 'Achievement',
};

export default function CommunityPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [posts, setPosts] = useState(COMMUNITY_POSTS);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [composerOpen, setComposerOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const visiblePosts = posts.filter(
    (p) => activeFilter === 'All' || p.type === FILTER_MAP[activeFilter]
  );

  const toggleLike = (id: string) => {
    const already = likedIds.includes(id);
    setLikedIds((prev) => (already ? prev.filter((x) => x !== id) : [...prev, id]));
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: p.likes + (already ? -1 : 1) } : p))
    );
  };

  const addPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setPosts((prev) => [
      {
        id: String(Date.now()),
        user: 'You',
        role: 'Builder',
        content: draft.trim(),
        tags: ['#Zyreon', '#BuildNote'],
        likes: 1,
        comments: 0,
        type: 'Project',
      },
      ...prev,
    ]);
    setDraft('');
    setComposerOpen(false);
  };

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="label">Community</p>
              <h1>The Nexus</h1>
              <p className="lead">
                Notes, builds, and discoveries shared by people working through Zyreon.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setComposerOpen((v) => !v)}
              className="btn"
            >
              <Plus size={16} />
              Share discovery
            </button>
          </div>
        </div>
      </section>

      <section className="band band--tight band--seam">
        <div className="wrap" style={{ maxWidth: '860px' }}>
          {composerOpen && (
            <form onSubmit={addPost} className="p-6 surface-stone mb-8">
              <p className="label" style={{ marginBottom: '10px' }}>
                New Note
              </p>
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Share a prompt pattern, build insight, or mission takeaway..."
                className="w-full h-28 p-4 bg-[var(--paper)] border border-[var(--rule-strong)] text-base outline-none focus:border-[var(--accent)] mb-4"
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  className="btn btn--ghost btn--sm"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn--accent btn--sm">
                  Post note
                </button>
              </div>
            </form>
          )}

          <div className="flex flex-wrap gap-2 mb-8">
            {['All', 'Projects', 'Discussions', 'Achievements'].map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`font-mono text-[11px] uppercase tracking-[0.08em] px-4 py-2 rounded-full border transition cursor-pointer ${
                    active
                      ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                      : 'bg-transparent text-[var(--muted)] border-[var(--rule-strong)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="cases" style={{ marginTop: 0 }}>
            {visiblePosts.map((post) => {
              const liked = likedIds.includes(post.id);
              return (
                <article className="case" key={post.id}>
                  <div>
                    <div className="case__kicker">{post.type}</div>
                    <div className="mt-2 font-medium text-sm text-[var(--ink)]">{post.user}</div>
                    <div className="text-xs text-[var(--muted)]">{post.role}</div>
                  </div>

                  <div>
                    <p className="text-[var(--ink-soft)] mb-3" style={{ fontSize: '16px' }}>
                      {post.content}
                    </p>
                    <div className="flex flex-wrap gap-3 font-mono text-[11px] text-[var(--muted)]">
                      {post.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-5 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => toggleLike(post.id)}
                      className={`inline-flex items-center gap-1.5 text-sm cursor-pointer ${
                        liked ? 'text-[var(--accent)] font-medium' : 'text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <Heart size={15} />
                      {post.likes}
                    </button>
                    <span className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)]">
                      <MessageSquare size={15} />
                      {post.comments}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
