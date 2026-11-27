'use client';

import { SignInButton } from '@clerk/nextjs';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function SignInPage() {
  return (
    <section className="band flex items-center justify-center px-6">
      <div className="w-full max-w-md surface-card p-8 md:p-10">
        <p className="label">Account</p>
        <h1 className="mb-4" style={{ fontSize: '34px' }}>
          Pick up where you left off.
        </h1>
        <p className="small muted mb-8">
          Sign in to your Zyreon account to save workshop progress, XP, and mission audits.
        </p>
        <SignInButton mode="modal">
          <button type="button" className="btn btn--accent w-full">
            Continue to sign in <ArrowRight size={16} />
          </button>
        </SignInButton>
        <p className="small muted mt-6 mb-0">
          New to Zyreon?{' '}
          <Link href="/sign-up" className="text-[var(--ink)] underline">
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
}
