'use client';

import { SignUpButton } from '@clerk/nextjs';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function SignUpPage() {
  return (
    <section className="band flex items-center justify-center px-6">
      <div className="w-full max-w-md surface-card p-8 md:p-10">
        <p className="label">Start building</p>
        <h1 className="mb-4" style={{ fontSize: '34px' }}>
          Your next build starts here.
        </h1>
        <p className="small muted mb-8">
          Create a Zyreon account to track workshops, lab experiments, and graded missions.
        </p>
        <SignUpButton mode="modal">
          <button type="button" className="btn btn--accent w-full">
            Create your account <ArrowRight size={16} />
          </button>
        </SignUpButton>
        <p className="small muted mt-6 mb-0">
          Already a member?{' '}
          <Link href="/sign-in" className="text-[var(--ink)] underline">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}
