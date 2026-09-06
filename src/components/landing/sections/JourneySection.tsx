'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Compass, BookOpen, Beaker, Hammer, CheckCircle, Award } from 'lucide-react';

const JOURNEY_STEPS = [
  { label: 'Discover', icon: Compass, color: 'text-blue-400', description: 'Find your path in the AI universe.' },
  { label: 'Learn', icon: BookOpen, color: 'text-green-400', description: 'Absorb concepts through interactive workshops.' },
  { label: 'Experiment', icon: Beaker, color: 'text-yellow-400', description: 'Break things in the AI Lab.' },
  { label: 'Build', icon: Hammer, color: 'text-orange-400', description: 'Create real AI-powered applications.' },
  { label: 'Test', icon: CheckCircle, color: 'text-purple-400', description: 'Validate your skills with AI quizzes.' },
  { label: 'Master', icon: Award, color: 'text-zyreon-accent', description: 'Become an AI Architect.' },
];

export default function JourneySection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden bg-zyreon-dark/50">
      <div className="max-w-7xl mx-auto text-center mb-24">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold tracking-tighter mb-6"
        >
          The Learning <span className="text-zyreon-accent">Universe</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl text-white/50 max-w-2xl mx-auto"
        >
          A non-linear path to mastery. Move from curiosity to architecture through a sequence of interactive milestones.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Connection Line */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -translate-y-1/2 z-0" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 relative z-10">
          {JOURNEY_STEPS.map((step, index) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-8 rounded-3xl glass border border-white/10 hover:border-zyreon-accent/50 transition-all duration-500 text-center"
            >
              <div className={`mx-auto w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500 ${step.color}`}>
                <step.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">{step.label}</h3>
              <p className="text-white/50 leading-relaxed">{step.description}</p>

              {/* Step Number */}
              <div className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-zyreon-black border border-white/20 flex items-center justify-center text-sm font-mono text-white/40">
                0{index + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
