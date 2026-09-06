'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';

export default function FounderSection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="relative rounded-[3rem] overflow-hidden glass border border-white/10 p-12 md:p-20 text-center">
          {/* Abstract Background Element */}
          <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-zyreon-accent/20 blur-[120px] rounded-full" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">
              Built for the people <br />
              <span className="text-zyreon-accent">building what's next.</span>
            </h2>

            <div className="flex flex-col items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-zyreon-accent to-yellow-600 p-1">
                  <div className="w-full h-full rounded-full bg-zyreon-black overflow-hidden">
                    <img
                      src="https://via.placeholder.com/150" // I will replace this with actual asset if available
                      alt="Parmeshar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-zyreon-black border border-white/20 rounded-full flex items-center justify-center text-zyreon-accent">
                  <Zap size={14} />
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold">Parmeshar</h3>
                <p className="text-white/50 text-lg">Founder & Visionary</p>
              </div>

              <a
                href="https://www.linkedin.com/in/parmeshar/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-zyreon-accent transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <Linkedin size={20} />
                Connect on LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { Zap } from 'lucide-react';
