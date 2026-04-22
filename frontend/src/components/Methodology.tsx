'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Search, Users, Zap, TrendingUp, Shield, Sparkles, Target } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    title: 'AUDIT',
    description: 'We diagnose your execution gaps across tech, marketing, and strategy. No assumptions.',
    duration: 'Week 1',
    icon: <Search className="w-6 h-6 text-[#00A8FF]" />,
    color: 'from-[#00A8FF]/20 to-blue-500/20'
  },
  {
    title: 'SQUAD',
    description: 'We assemble a cross-functional team matched specifically to your problem and industry.',
    duration: 'Week 1-2',
    icon: <Users className="w-6 h-6 text-blue-400" />,
    color: 'from-blue-500/20 to-indigo-500/20'
  },
  {
    title: 'SPRINT',
    description: '2-week execution sprints. Daily async updates. Weekly syncs. Real output every 14 days.',
    duration: 'Ongoing',
    icon: <Zap className="w-6 h-6 text-purple-400" />,
    color: 'from-purple-500/20 to-fuchsia-500/20'
  },
  {
    title: 'SCALE',
    description: "We embed deeper or hand off with full documentation. Your growth doesn't depend on us but it accelerates.",
    duration: 'Flexible',
    icon: <TrendingUp className="w-6 h-6 text-rose-400" />,
    color: 'from-rose-500/20 to-red-500/20'
  }
];


export default function Methodology() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Background Color Transition
      gsap.fromTo(sectionRef.current,
        { backgroundColor: '#000000' },
        {
          backgroundColor: '#fdfbf7',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 95%',
            end: 'top 40%',
            scrub: true,
          }
        }
      );

      // 2. Parallax Numbers
      const steps = gsap.utils.toArray('.methodology-step');
      steps.forEach((step: any, i) => {
        const number = step.querySelector('.step-number');
        const content = step.querySelector('.step-content');

        gsap.fromTo(number, 
          { 
            x: i % 2 === 0 ? 400 : -400,
            y: 150, 
            opacity: 0 
          },
          {
            x: 0,
            y: -50,
            opacity: 0.15,
            scrollTrigger: {
              trigger: step,
              start: 'top bottom',
              end: 'top 20%',
              scrub: 1,
            }
          }
        );

        gsap.fromTo(content,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="methodology" className="relative py-48 bg-[#fdfbf7] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-8">
        {/* Header - Editorial Style */}
        <div className="mb-48">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4"
          >
            <span className="text-xs font-bold uppercase tracking-[0.6em] text-black/30 block font-display">
              Our Methodology
            </span>
            <h2 className="text-6xl md:text-9xl font-black tracking-tighter text-black uppercase font-display leading-[0.8]">
              The <br />
              <span className="text-black/10">Execution</span> <br />
              Model
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 max-w-md"
          >
            <p className="text-xl text-black/60 font-sans leading-relaxed">
              We've stripped away the agency fluff to focus on one thing: <span className="text-black font-bold">getting it done.</span> Four phases of relentless execution.
            </p>
          </motion.div>
        </div>

        {/* Steps Container - Vertical Staggered */}
        <div ref={containerRef} className="space-y-32 relative">
          {/* Vertical Connecting Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-black/5 hidden md:block" />

          {STEPS.map((step, i) => (
            <div 
              key={i} 
              className={`methodology-step relative flex flex-col md:flex-row items-center ${
                i % 2 === 0 ? 'md:justify-start' : 'md:justify-end'
              }`}
            >
              {/* Massive Background Number */}
              <div className={`step-number absolute text-[18rem] md:text-[28rem] font-black leading-none pointer-events-none font-display text-black select-none ${
                i % 2 === 0 ? 'md:-right-20' : 'md:-left-20'
              }`}>
                0{i + 1}
              </div>

              {/* Step Content Card */}
              <div className="step-content relative z-10 w-full md:w-1/2 p-6 md:p-8">
                <div className="group relative">
                  <div className="mb-4 p-4 w-fit rounded-2xl bg-black/5 border border-black/5 group-hover:bg-black group-hover:text-white transition-all duration-500">
                    {step.icon}
                  </div>
                  
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-black/30">
                      Phase 0{i + 1} // {step.duration}
                    </span>
                  </div>

                  <h3 className="text-3xl md:text-5xl font-black text-black uppercase tracking-tighter mb-6 font-display">
                    {step.title}
                  </h3>
                  
                  <p className="text-lg md:text-xl text-black/50 leading-relaxed font-sans max-w-md group-hover:text-black/80 transition-colors">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
