'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Rocket, Building2, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function CTASection() {
  const { scrollYProgress } = useScroll();
  
  // Parallax values for the 3D environment
  const cubeRotateX = useTransform(scrollYProgress, [0.8, 1], [45, 405]);
  const cubeRotateY = useTransform(scrollYProgress, [0.8, 1], [45, 405]);
  const contentY = useTransform(scrollYProgress, [0.8, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0.8, 0.9], [0, 1]);

  return (
    <section id="cta-section" className="relative w-full min-h-screen bg-[#000000] overflow-hidden flex items-center justify-center py-32">
      {/* Background Cinematic Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 blur-[160px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full flex flex-col items-center">
        
        {/* 3D Cinematic Element */}
        <div className="relative mb-24 perspective-[1500px]">
          <motion.div 
            style={{ 
              rotateX: cubeRotateX, 
              rotateY: cubeRotateY,
              transformStyle: 'preserve-3d' 
            }}
            className="relative w-48 h-48 md:w-64 md:h-64"
          >
            {/* 3D Glass Cube Faces */}
            {[
              { transform: 'rotateY(0deg) translateZ(128px)' },
              { transform: 'rotateY(180deg) translateZ(128px)' },
              { transform: 'rotateY(90deg) translateZ(128px)' },
              { transform: 'rotateY(-90deg) translateZ(128px)' },
              { transform: 'rotateX(90deg) translateZ(128px)' },
              { transform: 'rotateX(-90deg) translateZ(128px)' }
            ].map((face, i) => (
              <div
                key={i}
                className="absolute inset-0 border border-white/10 bg-white/[0.02] backdrop-blur-md shadow-[inset_0_0_40px_rgba(255,255,255,0.05)]"
                style={{ ...face, backfaceVisibility: 'visible' }}
              />
            ))}
            
            {/* Internal Core Light */}
            <div className="absolute inset-0 m-auto w-12 h-12 bg-blue-500/20 rounded-full blur-2xl animate-pulse" />
          </motion.div>
        </div>

        {/* Content Section */}
        <motion.div 
          style={{ y: contentY, opacity }}
          className="text-center flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/10 mb-8">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">Ready to execute?</span>
          </div>

          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase italic font-display leading-[0.8] mb-12">
            Reach the <br />
            <span className="text-blue-600">Next Stage</span>
          </h2>

          <p className="text-lg md:text-2xl text-white/40 max-w-2xl font-sans leading-relaxed mb-16">
            We don't sell hours. We sell outcomes. <br />
            Choose your execution path and start shipping.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-6 w-full max-w-xl">
            <Link 
              href="/contact"
              className="flex-1 group relative px-8 py-6 bg-white text-black font-black uppercase tracking-tighter rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 text-center"
            >
              <span className="relative z-10 flex items-center justify-center gap-2 text-xl">
                Start Project <Rocket size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
            </Link>

            <Link 
              href="/audit"
              className="flex-1 group relative px-8 py-6 border border-white/10 text-white font-black uppercase tracking-tighter rounded-2xl overflow-hidden transition-all hover:border-white/30 hover:bg-white/5 active:scale-95 text-center"
            >
              <span className="relative z-10 flex items-center justify-center gap-2 text-xl">
                Team Audit <Building2 size={20} className="group-hover:scale-110 transition-transform" />
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
