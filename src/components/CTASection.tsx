'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Rocket, Building2, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function CTASection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  // Parallax and rotation values
  const cubeRotateX = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const cubeRotateY = useTransform(scrollYProgress, [0, 1], [0, 720]);
  const shard1Y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const shard2Y = useTransform(scrollYProgress, [0, 1], [50, -150]);
  const shard3Y = useTransform(scrollYProgress, [0, 1], [-200, 200]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section 
      id="cta-section" 
      ref={containerRef}
      className="relative w-full min-h-[100vh] bg-[#050505] overflow-hidden flex items-center justify-center py-24"
    >
      {/* 3D Parallax Background Layer */}
      <motion.div style={{ opacity: bgOpacity }} className="absolute inset-0 pointer-events-none">
        {/* Dynamic Glows */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Floating 3D Shards */}
        <motion.div style={{ y: shard1Y }} className="absolute top-[20%] left-[15%] w-16 h-16 border border-white/10 bg-white/5 rotate-45 backdrop-blur-sm" />
        <motion.div style={{ y: shard2Y }} className="absolute top-[60%] right-[10%] w-24 h-24 border border-white/10 bg-white/5 -rotate-12 backdrop-blur-sm" />
        <motion.div style={{ y: shard3Y }} className="absolute bottom-[15%] left-[25%] w-12 h-12 border border-white/10 bg-white/5 rotate-[60deg] backdrop-blur-sm" />
        
        {/* Grid Floor */}
        <div className="absolute bottom-0 left-0 w-full h-[30%] bg-[linear-gradient(to_bottom,transparent,#000)] z-10" />
        <div className="absolute bottom-0 left-0 w-full h-full opacity-10 [perspective:1000px]">
          <div className="absolute inset-0 [background-image:linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] [background-size:100px_100px] [transform:rotateX(60deg)_translateZ(-200px)]" />
        </div>
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto px-8 w-full flex flex-col items-center">
        
        {/* Central Cinematic Logo */}
        <div className="relative mb-16 perspective-[2000px]">
          <motion.div 
            style={{ 
              rotateY: cubeRotateY,
              transformStyle: 'preserve-3d' 
            }}
            className="relative w-32 h-32 md:w-48 md:h-48 flex items-center justify-center"
          >
            <img 
              src="/wx_logos/wx.png" 
              alt="WX Logo" 
              className="w-full h-full object-contain" 
            />
          </motion.div>
        </div>

        {/* Action Content */}
        <div className="text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 rounded-full border border-white/10 mb-12 backdrop-blur-sm"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/80">Are you ready?</span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase font-display leading-[0.75] mb-16 relative">
            Next <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-400">Gen Tech.</span>
          </h2>

          {/* Path Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
            {[
              { 
                title: 'Start Project', 
                desc: 'Scale your ideas with our execution squad.', 
                icon: Rocket, 
                href: '/contact',
                primary: true 
              },
              { 
                title: 'Team Audit', 
                desc: 'Optimise your existing tech ecosystem.', 
                icon: Building2, 
                href: '/audit',
                primary: false 
              }
            ].map((path, i) => (
              <Link key={i} href={path.href}>
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  className={`group relative p-8 rounded-[2rem] border transition-all duration-500 text-left h-full flex flex-col justify-between ${
                    path.primary 
                    ? 'bg-blue-600 border-blue-500 shadow-[0_15px_40px_rgba(37,99,235,0.3)]' 
                    : 'bg-white/5 border-white/10 backdrop-blur-xl hover:bg-white/10'
                  }`}
                >
                  <div>
                    <path.icon className={`w-8 h-8 mb-6 ${path.primary ? 'text-white' : 'text-blue-500'}`} />
                    <h3 className="text-2xl font-black uppercase tracking-tighter text-white mb-3 font-display">
                      {path.title}
                    </h3>
                    <p className={`text-sm mb-8 ${path.primary ? 'text-white/80' : 'text-white/40'}`}>
                      {path.desc}
                    </p>
                  </div>
                  <div className={`inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest ${path.primary ? 'text-white' : 'text-blue-500'}`}>
                    Initialize <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
