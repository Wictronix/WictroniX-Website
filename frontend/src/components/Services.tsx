'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Globe, Rocket, Zap, BarChart3, Search, Share2, Target, Briefcase, TrendingUp, Lightbulb, Users } from 'lucide-react';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    id: 'technology',
    eyebrow: '◆ TECHNOLOGY',
    headline: 'Web & Mobile Apps',
    items: ['AI Agents', 'SaaS Products', 'Cloud & DevOps', 'UI/UX Design'],
    color: 'blue',
    accent: '#3b82f6',
    gradient: 'from-blue-500/20 via-blue-400/5 to-indigo-500/20',
    border: 'border-blue-500/30',
    glow: 'shadow-[0_0_30px_rgba(59,130,246,0.3)]',
    icon: <Briefcase className="w-6 h-6 text-blue-400" />,
    link: '/services/technology',
    objects: (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 right-10 w-16 h-16 border border-blue-500/20 rounded-xl bg-blue-500/5"
        />
        <motion.div 
          animate={{ x: [0, 15, 0], y: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-20 left-10 w-12 h-12 border border-[#00A8FF]/10 rounded-full bg-[#00A8FF]/5"
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/4 w-2 h-2 rounded-full bg-blue-400"
        />
      </div>
    )
  },
  {
    id: 'marketing',
    eyebrow: '◈ MARKETING',
    headline: 'SEO & Organic',
    items: ['Performance Ads', 'Brand & Identity', 'Content Strategy', 'Social Media'],
    color: 'green',
    accent: '#10b981',
    gradient: 'from-emerald-500/20 via-green-400/5 to-teal-500/20',
    border: 'border-emerald-500/30',
    glow: 'shadow-[0_0_30px_rgba(16,185,129,0.3)]',
    icon: <Globe className="w-6 h-6 text-emerald-400" />,
    link: '/services/marketing',
    objects: (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-20 h-20 border border-emerald-500/20 rounded-full bg-emerald-500/5 "
        />
        <motion.div 
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-10 right-20 w-14 h-14 border border-teal-500/10 rotate-45 bg-teal-500/5"
        />
        <motion.div 
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/4 w-3 h-3 rounded-full bg-emerald-400"
        />
      </div>
    )
  },
  {
    id: 'consulting',
    eyebrow: '◇ CONSULTING',
    headline: 'GTM Strategy',
    items: ['Business Dev', 'Fundraising', 'Market Research', 'Operations'],
    color: 'amber',
    accent: '#f59e0b',
    gradient: 'from-amber-500/20 via-orange-400/5 to-yellow-500/20',
    border: 'border-amber-500/30',
    glow: 'shadow-[0_0_30px_rgba(245,158,11,0.3)]',
    icon: <Rocket className="w-6 h-6 text-amber-400" />,
    link: '/services/consulting',
    objects: (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ x: [-20, 20, -20] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-0 right-0 h-[1px] bg-amber-500/10 shadow-[0_0_10px_amber-500/5]"
        />
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-10 -right-10 w-40 h-40 border border-amber-500/5 rounded-full"
        />
        <motion.div 
          animate={{ y: [0, -15, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 left-1/3 w-10 h-10 border border-orange-500/20 rounded-lg bg-orange-500/5"
        />
      </div>
    )
  },
  {
    id: 'ai-automation',
    eyebrow: '◆ AI AUTOMATION',
    headline: 'Custom AI Agents',
    items: ['LLM Integration', 'Workflow Automation', 'Predictive Analytics', 'Voice AI'],
    color: 'purple',
    accent: '#a855f7',
    gradient: 'from-purple-500/20 via-fuchsia-400/5 to-violet-500/20',
    border: 'border-purple-500/30',
    glow: 'shadow-[0_0_30px_rgba(168,85,247,0.3)]',
    icon: <Zap className="w-6 h-6 text-purple-400" />,
    link: '/services/ai',
    objects: (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            opacity: [0.1, 0.3, 0.1],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_70%)]"
        />
        <div className="absolute top-1/4 left-10 grid grid-cols-2 gap-2 opacity-20">
          {[...Array(4)].map((_, i) => (
            <motion.div 
              key={i}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
              className="w-2 h-2 bg-purple-400 rounded-sm"
            />
          ))}
        </div>
      </div>
    )
  },
  {
    id: 'creative-studio',
    eyebrow: '◈ CREATIVE STUDIO',
    headline: 'Brand Identity',
    items: ['Motion Graphics', '3D Visualization', 'Interactive Design', 'Content Creation'],
    color: 'rose',
    accent: '#f43f5e',
    gradient: 'from-rose-500/20 via-pink-400/5 to-red-500/20',
    border: 'border-rose-500/30',
    glow: 'shadow-[0_0_30px_rgba(244,63,94,0.3)]',
    icon: <Lightbulb className="w-6 h-6 text-rose-400" />,
    link: '/services/creative',
    objects: (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            rotate: [0, 360],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 -left-20 w-60 h-60 border border-rose-500/10 rounded-[40%]"
        />
        <motion.div 
          animate={{ 
            y: [-10, 10, -10],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-12 h-12 border border-rose-500/20 rounded-full bg-rose-500/5"
        />
      </div>
    )
  }
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        }
      });

      // 1. Pass through: Header moves to top docking position
      tl.fromTo(headerRef.current,
        { y: "40vh", opacity: 0 },
        { y: "0vh", opacity: 1, duration: 1, ease: "power2.out" }
      );

      // 3. Horizontal Scroll
      tl.to(containerRef.current, {
        x: () => -(containerRef.current!.scrollWidth - window.innerWidth),
        ease: "none",
        duration: 3,
      }, "+=0.2");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="relative bg-black h-screen overflow-hidden flex flex-col justify-start pt-12 md:pt-16">
      {/* Header - Docks at top */}
      <div ref={headerRef} className="relative z-20 px-8 md:px-[10vw] mb-8 md:mb-12">
        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 block mb-2 font-display">
          What we do
        </span>
        <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white uppercase font-display leading-[1.1]">
          Three Engines. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00A8FF] via-emerald-400 to-amber-400">
            One Execution Layer.
          </span>
        </h2>
      </div>

      {/* Horizontal Scroll Area - Centered Vertically in remaining space */}
      <div className="relative flex-1 flex items-center w-full overflow-visible">
        <div 
          ref={containerRef} 
          className="flex gap-6 px-8 md:px-[10vw] w-max items-center"
        >
          {SERVICES.map((service, index) => (
            <div key={service.id} className="w-[240px] md:w-[320px]">
              <ServiceCard service={service} index={index} />
            </div>
          ))}

          {/* Minimal Final Link */}
          <div className="w-[240px] md:w-[300px] aspect-[4/5] flex flex-col items-center justify-center text-center p-6 border border-white/5 rounded-[1.5rem] bg-white/5">
            <h3 className="text-lg font-black text-white/20 uppercase tracking-tighter mb-4 font-display">
              Ready to <br />Execute?
            </h3>
            <Link 
              href="/contact"
              className="px-6 py-3 border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-white hover:text-black transition-all"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: any, index: number }) {
  return (
    <motion.div
      className="service-card group relative w-full aspect-[4/5] rounded-[1.5rem] border border-white/5 bg-[#0a0a0a] overflow-hidden transition-all duration-700 hover:border-transparent"
      style={{ 
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Background Gradient Layer */}
      <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
      
      {/* Border Glow Layer */}
      <div className={`absolute inset-0 rounded-[2.5rem] border-2 ${service.border} opacity-0 group-hover:opacity-100 group-hover:${service.glow} transition-all duration-700`} />

      {/* 3D Moving Objects */}
      {service.objects}

      {/* Content */}
      <div className="relative z-20 h-full p-6 md:p-8 flex flex-col">
        <div className="mb-4 p-2 w-fit rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-500">
          {service.icon}
        </div>

        <span className="text-[8px] font-bold tracking-[0.3em] text-white/30 uppercase mb-2 block font-display">
          {service.eyebrow}
        </span>

        <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter mb-4 font-display group-hover:text-white transition-colors">
          {service.headline}
        </h3>

        <div className="space-y-2 mb-auto">
          {service.items.map((item: string, i: number) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-current" style={{ color: service.accent }} />
              <span className="text-[10px] md:text-[12px] text-white/50 group-hover:text-white/80 transition-colors font-sans">
                {item}
              </span>
            </div>
          ))}
        </div>

        <Link 
          href={service.link}
          className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-all group-hover:translate-x-2"
        >
          Explore <ArrowRight size={14} />
        </Link>
      </div>

      {/* 3D Moving Objects */}
      {service.objects}

      {/* Content */}
      {/* ... (content div is already handled) */}
    </motion.div>
  );
}
