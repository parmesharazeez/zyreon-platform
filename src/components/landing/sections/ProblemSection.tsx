'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Video, FileText, Layout, ArrowRight } from 'lucide-react';

const OLD_WAY = [
  { icon: Video, label: 'Passive Videos', description: 'Watching hours of content without interacting.' },
  { icon: FileText, label: 'Static Notes', description: 'Reading PDFs and documentation in a vacuum.' },
  { icon: Layout, label: 'Generic Tutorials', description: 'Following step-by-step guides without understanding why.' },
];

export default function ProblemSection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight mb-8"
            >
              AI is moving <br />
              <span className="text-zyreon-accent">faster than</span> <br />
              education.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-xl text-white/50 max-w-lg leading-relaxed mb-12"
            >
              The world is changing every week. Traditional courses are outdated before they're even published. We need a new way to learn.
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-1 gap-6">
            {OLD_WAY.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-8 rounded-3xl border border-white/10 group hover:border-zyreon-accent/30 transition-all duration-500"
              >
                <div className="flex items-start gap-6">
                  <div className="p-3 bg-white/5 rounded-2xl text-white/40 group-hover:text-zyreon-accent transition-colors">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.label}</h3>
                    <p className="text-white/50 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-zyreon-accent text-black p-8 rounded-3xl flex items-center justify-between group cursor-pointer overflow-hidden relative"
            >
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">Zyreon changes that.</h3>
                <p className="font-medium opacity-80">Experience AI-first learning.</p>
              </div>
              <ArrowRight size={32} className="relative z-10 transition-transform group-hover:translate-x-2" />
              <div className="absolute right-0 bottom-0 w-32 h-32 bg-white/20 blur-3xl rounded-full translate-x-10 translate-y-10" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
