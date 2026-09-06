'use client';

import React from 'react';
import { motion } from 'framer-motion';
import WorkshopCard from '../WorkshopCard';

const FEATURED_WORKSHOPS = [
  {
    title: 'AI Foundations',
    description: 'Understand the fundamental principles of Neural Networks, LLMs, and the current state of artificial intelligence.',
    duration: '4 hours',
    difficulty: 'Beginner' as const,
    xp: 500,
    skills: ['LLMs', 'Neural Networks', 'AI Ethics'],
    slug: 'ai-foundations'
  },
  {
    title: 'Prompt Engineering',
    description: 'Learn the art of communicating with AI to elicit high-quality, precise, and creative outputs.',
    duration: '6 hours',
    difficulty: 'Beginner' as const,
    xp: 800,
    skills: ['Chain-of-Thought', 'Few-Shot', 'System Prompts'],
    slug: 'prompt-engineering'
  },
  {
    title: 'Build Your First AI App',
    description: 'Go from zero to production. Build a real-world application integrated with modern AI APIs.',
    duration: '12 hours',
    difficulty: 'Intermediate' as const,
    xp: 1500,
    skills: ['Next.js', 'API Integration', 'Vector DBs'],
    slug: 'first-ai-app'
  },
  {
    title: 'AI Agents',
    description: 'Design and deploy autonomous agents capable of reasoning, planning, and executing complex workflows.',
    duration: '15 hours',
    difficulty: 'Advanced' as const,
    xp: 2500,
    skills: ['Agentic Workflows', 'Tool-Use', 'AutoGPT'],
    slug: 'ai-agents'
  },
  {
    title: 'Generative AI',
    description: 'Explore the frontier of image, video, and audio generation. Learn the architecture behind Diffusion models.',
    duration: '10 hours',
    difficulty: 'Intermediate' as const,
    xp: 1200,
    skills: ['Stable Diffusion', 'Midjourney', 'GANs'],
    slug: 'generative-ai'
  },
  {
    title: 'Computer Vision',
    description: 'Teach machines to see. Understand object detection, segmentation, and image recognition.',
    duration: '14 hours',
    difficulty: 'Advanced' as const,
    xp: 2000,
    skills: ['PyTorch', 'CNNs', 'YOLO'],
    slug: 'computer-vision'
  },
];

export default function FeaturedWorkshopsSection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-bold tracking-tighter mb-6"
            >
              Master the <span className="text-zyreon-accent">Frontier</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/50 max-w-2xl"
            >
              Curated learning paths designed by industry experts to take you from curiosity to competence.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link
              href="/workshops"
              className="px-6 py-3 glass rounded-full font-bold hover:bg-white/10 transition-all inline-flex items-center gap-2"
            >
              View All Workshops <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_WORKSHOPS.map((workshop, index) => (
            <motion.div
              key={workshop.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <WorkshopCard {...workshop} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Re-importing ArrowRight since it was missing in the provided snippet but used
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
