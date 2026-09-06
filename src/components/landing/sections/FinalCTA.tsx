'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SignedIn, SignedOut, SignInButton } from '@clerk/nextjs';
import Link from 'next/link';

export default function FinalCTA() {
  return (
    <section className="relative py-40 px-6 overflow-hidden text-center">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-zyreon-accent/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-12 leading-tight"
        >
          YOUR AI JOURNEY <br />
          <span className="text-zyreon-accent">STARTS HERE.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <SignedOut>
            <SignInButton mode="modal">
              <button className="px-12 py-6 bg-white text-black rounded-full font-bold text-2xl hover:bg-zyreon-accent transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-2xl">
                ENTER ZYREON
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <Link
              href="/dashboard"
              className="px-12 py-6 bg-white text-black rounded-full font-bold text-2xl hover:bg-zyreon-accent transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-2xl"
            >
              GO TO DASHBOARD
            </Link>
          </SignedIn>
        </motion.div>
      </div>
    </section>
  );
}
