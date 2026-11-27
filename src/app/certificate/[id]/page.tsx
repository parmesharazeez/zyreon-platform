'use client';

import React from 'react';
import Image from 'next/image';
import { Award } from 'lucide-react';
import { useParams } from 'next/navigation';

export default function CertificatePage() {
  const params = useParams();
  const certId = params.id;

  return (
    <section className="band flex items-center justify-center px-6">
      <div className="relative max-w-4xl w-full bg-[var(--paper)] p-10 md:p-16 border-2 border-[var(--ink)] text-center">
        <div className="flex items-center justify-between mb-12 pb-6 border-b border-[var(--rule)]">
          <Image
            src="/assets/zyreon-wordmark.png"
            alt="zyreon"
            width={108}
            height={22}
            className="h-[22px] w-auto"
          />
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--muted)]">
            CERT-ID: {certId}
          </span>
        </div>

        <Award size={44} className="mx-auto mb-5 text-[var(--accent)]" />
        <p className="label">Certificate of Completion</p>

        <div className="space-y-4 my-10">
          <p className="muted mx-auto">This certifies that</p>
          <h1 style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
            Parmeshar Azeez Singh Bawa
          </h1>
          <p className="muted mx-auto">has completed all missions and evaluations in</p>
          <h2 className="text-[var(--accent)]" style={{ fontSize: 'clamp(22px, 2.8vw, 32px)' }}>
            AI Agents &amp; Autonomous Workflows
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-12 max-w-lg mx-auto pt-8 border-t border-[var(--rule)]">
          <div>
            <p className="font-medium mb-1">Parmeshar</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] m-0">
              Zyreon Founder
            </p>
          </div>
          <div>
            <p className="font-medium mb-1">{new Date().toLocaleDateString()}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] m-0">
              Date of Issue
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
