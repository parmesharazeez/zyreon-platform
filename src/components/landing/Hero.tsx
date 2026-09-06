'use client';

import React from 'react';
import { motion } from 'framer-motion';
import FocusOrb from '@/components/ui/FocusOrb';
import { SignedIn, SignedOut, SignInButton } from '@clerk/nextjs';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      <FocusOrb />

      <div className="relative z-10 text-center max-w-6xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <h1 className="text-7xl md:text-9xl lg:text-[11rem] font-bold tracking-tighter leading-[0.9] mb-8">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              LEARN AI.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="block text-zyreon-accent"
            >
              BUILD WHAT'S NEXT.
            </motion.span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xl md:text-2xl text-white/50 max-w-3xl mx-auto mb-12 leading-relaxed font-light"
        >
          Interactive workshops, AI-powered challenges and quizzes designed for the generation building the future.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <SignedOut>
            <SignInButton mode="modal">
              <button className="px-10 py-5 bg-white text-black rounded-full font-bold text-xl hover:bg-zyreon-accent transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl">
                ENTER ZYREON
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <Link
              href="/dashboard"
              className="px-10 py-5 bg-white text-black rounded-full font-bold text-xl hover:bg-zyreon-accent transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl"
            >
              GO TO DASHBOARD
            </Link>
          </SignedIn>

          <Link
            href="/workshops"
            className="px-10 py-5 glass text-white rounded-full font-bold text-xl hover:bg-white/10 transition-all duration-300 transform hover:scale-105 active:scale-95 backdrop-blur-md"
          >
            EXPLORE WORKSHOPS
          </Link>
        </motion.div>
      </div>

      {/* Cinematic Background Glows */}
      <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] bg-zyreon-accent/10 blur-[160px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 -right-40 w-[600px] h-[600px] bg-zyreon-accent/10 blur-[160px] rounded-full animate-pulse" />
    </section>
  );
}
