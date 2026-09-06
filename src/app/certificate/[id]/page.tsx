'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';
import { useParams } from 'next/navigation';

export default function CertificatePage() {
  const params = useParams();
  const certId = params.id;

  return (
    <div className="min-h-screen bg-zyreon-black text-white flex items-center justify-center p-6 print:bg-white print:text-black">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative max-w-4xl w-full aspect-[1.414/1] glass p-12 rounded-lg border-[16px] border-double border-zyreon-accent flex flex-col items-center justify-center text-center print:border-black print:bg-white print:text-black print:shadow-none"
      >
        <div className="absolute top-12 left-12">
          <div className="text-zyreon-accent font-bold tracking-tighter text-2xl">ZYREON</div>
        </div>
        <div className="absolute top-12 right-12">
          <div className="text-white/20 font-mono text-xs print:text-black/20">CERT-ID: {certId}</div>
        </div>

        <div className="mb-12">
          <Award size={80} className="mx-auto mb-6 text-zyreon-accent print:text-black" />
          <h1 className="text-6xl font-serif font-bold mb-4 tracking-tight print:text-black">Certificate of Completion</h1>
          <div className="w-32 h-1 bg-zyreon-accent mx-auto print:bg-black" />
        </div>

        <div className="space-y-8 mb-16">
          <p className="text-2xl text-white/60 print:text-black/60">This is to certify that</p>
          <h2 className="text-5xl font-bold italic underline underline-offset-8 decoration-zyreon-accent print:text-black print:decoration-black">
            Parmeshar Azeez Singh Bawa
          </h2>
          <p className="text-2xl text-white/60 print:text-black/60">
            has successfully completed the workshop
          </p>
          <h3 className="text-4xl font-bold text-zyreon-accent print:text-black">
            AI Agents & Autonomous Workflows
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-24 w-full max-w-2xl mt-12">
          <div className="text-center">
            <div className="border-t border-white/20 pt-4 print:border-black">
              <p className="font-bold print:text-black">Parmeshar</p>
              <p className="text-xs text-white/40 print:text-black/40">Zyreon Founder</p>
            </div>
          </div>
          <div className="text-center">
            <div className="border-t border-white/20 pt-4 print:border-black">
              <p className="font-bold print:text-black">{new Date().toLocaleDateString()}</p>
              <p className="text-xs text-white/40 print:text-black/40">Date of Issue</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
