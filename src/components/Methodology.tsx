'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Search, Users, Zap, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    title: 'AUDIT',
    description: 'We diagnose your execution gaps across tech, marketing, and strategy. No assumptions.',
    duration: 'Week 1',
    icon: <Search className="w-5 h-5" />,
    accent: '#00A8FF',
    accentRgb: '0, 168, 255',
  },
  {
    title: 'SQUAD',
    description: 'We assemble a cross-functional team matched specifically to your problem and industry.',
    duration: 'Week 1-2',
    icon: <Users className="w-5 h-5" />,
    accent: '#6366f1',
    accentRgb: '99, 102, 241',
  },
  {
    title: 'SPRINT',
    description: '2-week execution sprints. Daily async updates. Weekly syncs. Real output every 14 days.',
    duration: 'Ongoing',
    icon: <Zap className="w-5 h-5" />,
    accent: '#a855f7',
    accentRgb: '168, 85, 247',
  },
  {
    title: 'SCALE',
    description: "We embed deeper or hand off with full documentation. Your growth doesn't depend on us — but it accelerates.",
    duration: 'Flexible',
    icon: <TrendingUp className="w-5 h-5" />,
    accent: '#f43f5e',
    accentRgb: '244, 63, 94',
  }
];

// Deterministic particles
const PARTICLES = [
  { top: '10%', left: '15%', size: 2, duration: 8, delay: 0 },
  { top: '20%', left: '75%', size: 1.5, duration: 6, delay: 1 },
  { top: '50%', left: '5%', size: 2.5, duration: 9, delay: 0.5 },
  { top: '70%', left: '85%', size: 2, duration: 7, delay: 2 },
  { top: '85%', left: '45%', size: 1.5, duration: 6, delay: 1.5 },
  { top: '35%', left: '92%', size: 2, duration: 8, delay: 3 },
];

export default function Methodology() {
  const sectionRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  
  // Refs for title words
  const titleWordsRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Portal Circle Expand
      gsap.fromTo(portalRef.current,
        { clipPath: 'circle(0% at 50% 50%)' },
        {
          clipPath: 'circle(100% at 50% 50%)',
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 30%',
            end: 'top 0%',
            scrub: 1,
          }
        }
      );

      // Title words slide from right one by one
      gsap.fromTo('.title-word',
        { x: 200, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: titleWordsRef.current,
            start: 'top 40%',
            end: 'bottom 40%',
            scrub: 1.5,
          }
        }
      );

      // 2. Animated timeline line grows horizontally
      gsap.fromTo(lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 40%',
            end: 'bottom 0%', // Even slower animation, stretches until section leaves viewport
            scrub: 1,
          }
        }
      );

      // 3. Step cards animate in with stagger
      const steps = gsap.utils.toArray('.methodology-step');
      steps.forEach((step: any, i) => {
        const number = step.querySelector('.step-number');
        const content = step.querySelector('.step-content');

        // Giant number slides up
        gsap.fromTo(number,
          {
            y: 50,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 0.4, // Increased from 0.08 for better visibility
            ease: 'none',
            scrollTrigger: {
              trigger: step,
              start: 'top 40%',
              end: 'bottom 40%',
              scrub: 1.5,
            }
          }
        );

        // Content card slides up with 3D tilt
        gsap.fromTo(content,
          { y: 100, opacity: 0, rotateX: 10 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 40%',
              end: 'bottom 40%',
              scrub: 1.5,
            }
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="methodology" className="relative py-16 md:py-24 bg-[#060606] overflow-hidden">
      {/* Portal Reveal Wrapper */}
      <div
        ref={portalRef}
        className="absolute inset-0 z-0"
        style={{ clipPath: 'circle(0% at 50% 50%)', willChange: 'clip-path' }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,168,255,0.06),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,rgba(168,85,247,0.05),transparent_50%)]" />

        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#00A8FF] particle"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              '--particle-duration': `${p.duration}s`,
              '--particle-delay': `${p.delay}s`,
              opacity: 0.3,
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-white/25 block font-display">
              Our Methodology
            </span>
            <h2 
              ref={titleWordsRef}
              className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white uppercase font-display leading-[0.85]"
            >
              <span className="title-word inline-block" style={{ willChange: 'transform' } as any}>The</span> <br />
              <span className="title-word inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#00A8FF]/50 to-purple-500/50" style={{ willChange: 'transform' } as any}>Execution</span> <br />
              <span className="title-word inline-block" style={{ willChange: 'transform' } as any}>Model</span>
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 max-w-md"
          >
            <p className="text-sm md:text-xl text-white/40 font-sans leading-relaxed">
              We&apos;ve stripped away the agency fluff to focus on one thing: <span className="text-white font-bold">getting it done.</span> Four phases of relentless execution.
            </p>
          </motion.div>
        </div>

        {/* Timeline Grid */}
        <div ref={timelineRef} className="relative pt-8 lg:pt-32">
          {/* Horizontal glowing timeline line (Bounded) */}
          <div className="absolute top-12 left-0 right-0 h-[1px] hidden lg:block z-0">
            <div className="absolute inset-0 bg-white/[0.04]" />
            <div
              ref={lineRef}
              className="absolute inset-0 origin-left"
              style={{
                background: 'linear-gradient(90deg, #00A8FF, #6366f1, #a855f7, #f43f5e)',
                boxShadow: '0 0 15px rgba(0,168,255,0.3), 0 0 30px rgba(0,168,255,0.15)',
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative z-10">
            {STEPS.map((step, i) => (
              <div
                key={i}
                className="methodology-step relative flex flex-row lg:flex-col items-center lg:items-start group/step h-full gap-4 lg:gap-0"
              >
                {/* Number (Left on Mobile, Behind on Desktop) */}
                <div
                  className="step-number relative lg:absolute lg:-top-[150px] lg:left-8 w-10 lg:w-auto text-2xl lg:text-4xl font-black leading-none pointer-events-none font-display select-none z-0 lg:opacity-0 shrink-0"
                  style={{ color: step.accent }}
                >
                  0{i + 1}
                </div>

                {/* Timeline node (Desktop Only) */}
                <div className="absolute -top-[80px] lg:-top-[86px] left-1/2 lg:left-8 -translate-x-1/2 w-3 h-3 rounded-full z-20 hidden lg:block transition-all duration-500 group-hover/step:scale-150"
                  style={{
                    background: step.accent,
                    boxShadow: `0 0 20px rgba(${step.accentRgb}, 0.5), 0 0 40px rgba(${step.accentRgb}, 0.2)`,
                  }}
                />

                {/* Step Content Card */}
                <div
                  className="step-content relative z-10 w-full max-w-none lg:max-w-[240px] flex-grow flex flex-col mt-0 lg:-mt-6"
                  style={{ perspective: '1000px' }}
                >
                  <div className="group relative rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-xl p-5 transition-all duration-700 hover:border-transparent hover:-translate-y-2 w-full h-full flex flex-col">
                    {/* Hover glow */}
                    <div
                      className="absolute inset-0 rounded-[1.25rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 50% 0%, rgba(${step.accentRgb}, 0.12), transparent 70%)`,
                      }}
                    />

                    {/* Top accent line */}
                    <div
                      className="absolute top-0 left-[10%] right-[10%] h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                      style={{ background: `linear-gradient(90deg, transparent, rgba(${step.accentRgb}, 0.5), transparent)` }}
                    />

                    <div className="relative z-10 flex-grow flex flex-col">
                      {/* Icon */}
                      <div
                        className="mb-3 p-1.5 w-fit rounded-md border transition-all duration-500"
                        style={{
                          borderColor: `rgba(${step.accentRgb}, 0.2)`,
                          background: `rgba(${step.accentRgb}, 0.08)`,
                          color: step.accent,
                        }}
                      >
                        {step.icon}
                      </div>

                      {/* Phase label */}
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-white/25 font-sans">
                          Phase 0{i + 1} // {step.duration}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-black text-white uppercase tracking-tighter mb-2 font-display">
                        {step.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-white/40 leading-relaxed font-sans group-hover:text-white/70 transition-colors duration-500 flex-grow">
                        {step.description}
                      </p>
                    </div>

                    {/* Corner glow */}
                    <div
                      className="absolute -bottom-16 -right-16 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[50px] pointer-events-none"
                      style={{ background: `rgba(${step.accentRgb}, 0.15)` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
