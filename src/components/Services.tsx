'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Briefcase, Globe, Rocket, Zap, Lightbulb } from 'lucide-react';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

// ── Service Data ────────────────────────────────────────────────────────────
const SERVICES = [
  {
    id: 'technology',
    eyebrow: 'TECHNOLOGY',
    headline: 'Web & Mobile Apps',
    items: ['AI Agents', 'SaaS Products', 'Cloud & DevOps', 'UI/UX Design'],
    accent: '#00A8FF',
    accentRgb: '0, 168, 255',
    bgImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800',
    icon: <Briefcase className="w-5 h-5" />,
    link: '/services/technology',
  },
  {
    id: 'marketing',
    eyebrow: 'MARKETING',
    headline: 'SEO & Growth',
    items: ['Performance Ads', 'Brand & Identity', 'Content Strategy', 'Social Media'],
    accent: '#00A8FF',
    accentRgb: '0, 168, 255',
    bgImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800',
    icon: <Globe className="w-5 h-5" />,
    link: '/services/marketing',
  },
  {
    id: 'consulting',
    eyebrow: 'CONSULTING',
    headline: 'GTM Strategy',
    items: ['Business Dev', 'Fundraising', 'Market Research', 'Operations'],
    accent: '#00A8FF',
    accentRgb: '0, 168, 255',
    bgImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800',
    icon: <Rocket className="w-5 h-5" />,
    link: '/services/consulting',
  },
  {
    id: 'ai-automation',
    eyebrow: 'AI AUTOMATION',
    headline: 'Custom AI Agents',
    items: ['LLM Integration', 'Workflow Automation', 'Predictive Analytics', 'Voice AI'],
    accent: '#00A8FF',
    accentRgb: '0, 168, 255',
    bgImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800',
    icon: <Zap className="w-5 h-5" />,
    link: '/services/ai',
  },
  {
    id: 'creative-studio',
    eyebrow: 'CREATIVE STUDIO',
    headline: 'Brand Identity',
    items: ['Motion Graphics', '3D Visualization', 'Interactive Design', 'Content Creation'],
    accent: '#00A8FF',
    accentRgb: '0, 168, 255',
    bgImage: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800',
    icon: <Lightbulb className="w-5 h-5" />,
    link: '/services/creative',
  },
];



// ── Card scatter positions ──────────────────────────────────────────────────
// Cards aligned in a single horizontal line
const CARD_POSITIONS = [
  { x: 80,  y: 35, rotate: 0, scale: 1.0 },   
  { x: 112, y: 35, rotate: 0, scale: 1.0 },   
  { x: 144, y: 35, rotate: 0, scale: 1.0 },   
  { x: 176, y: 35, rotate: 0, scale: 1.0 },   
  { x: 208, y: 35, rotate: 0, scale: 1.0 },   
];

const DECOR = [
  { x: '90%',  y: '70%', size: 400,  rotate: 20,  color: '#00A8FF', opacity: 0.15 },
  { x: '140%', y: '10%', size: 300,  rotate: -30, color: '#00A8FF', opacity: 0.15 },
  { x: '190%', y: '75%', size: 500,  rotate: 15,  color: '#00A8FF', opacity: 0.12 },
];

// Canvas needs to be wider to accommodate larger cards and spacing
const CANVAS_W_VW = 340;

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef  = useRef<HTMLDivElement>(null);
  const headerRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${vh * 6}`,
          pin: true,
          pinSpacing: false,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      gsap.set(headerRef.current, {
        top: '50%',
        left: '50vw',
        xPercent: -50,
        yPercent: -50,
        textAlign: 'left',
        opacity: 1,
        scale: 1.5,
      });

      tl.to(headerRef.current, {
        top: '10%',
        left: '5vw',
        xPercent: 0,
        yPercent: 0,
        scale: 1,
        duration: 2.5,
        ease: 'power2.inOut',
      }, 0.6);

      tl.to(canvasRef.current, {
        x: -vw * 1.755,
        ease: 'none',
        duration: 4.1,
      }, 1.6);

      tl.to(canvasRef.current, {
        scale: 0.8,
        opacity: 0,
        filter: 'blur(20px)',
        duration: 0.3,
        ease: 'power2.in',
      }, 5.7);
      
      tl.to(sectionRef.current, {
        backgroundColor: '#060606',
        duration: 0.3,
        ease: 'power2.in',
      }, 5.7);
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-auto md:h-screen bg-[#F5F5F0] py-20 md:py-0 overflow-visible md:overflow-hidden"
    >
      {/* ── Mobile Layout (Stack) ── */}
      <div className="md:hidden flex flex-col px-6 w-full">
        <div className="mb-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#00A8FF] block mb-2 font-display">
            What we do
          </span>
          <h2 className="text-3xl font-black tracking-tighter text-[#1a1a1a] uppercase font-display leading-[1] mb-4">
            Three Engines. <br />
            <span style={{ WebkitTextStroke: '1px rgba(0,0,0,0.4)', color: 'rgba(0,0,0,0.1)' }}>One Execution Layer.</span>
          </h2>
          <p className="text-sm text-[#1a1a1a]/60 font-sans leading-relaxed">
            Tech · Marketing · Strategy — unified into one output.
          </p>
        </div>
        
        <div className="flex flex-col gap-8 pb-10">
          {SERVICES.map((service) => (
            <div key={service.id} className="w-full">
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </div>

      {/* ── Desktop Canvas (Horizontal) ── */}
      <div className="hidden md:block absolute inset-0 overflow-hidden">
        <div
          ref={canvasRef}
          className="absolute top-0 left-0 h-full"
          style={{
            width: `${CANVAS_W_VW}vw`,
            willChange: 'transform',
          }}
        >
          {/* ... Header and Cards (unchanged) ... */}
          <div
            ref={headerRef}
            className="absolute z-30 px-8 md:px-16 pointer-events-none w-full max-w-4xl"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#00A8FF] block mb-2 font-display">
              What we do
            </span>
            <h2
              className="font-black tracking-tighter text-[#1a1a1a] uppercase font-display leading-[1]"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
            >
              Three Engines.{' '}
              <span style={{ WebkitTextStroke: '1.5px rgba(0,0,0,0.4)', color: 'rgba(0,0,0,0.1)' }}>
                One Execution Layer.
              </span>
            </h2>
            <p className="mt-3 text-sm text-[#1a1a1a]/60 font-sans leading-relaxed">
              Tech · Marketing · Strategy — unified into one output.
            </p>
          </div>

          {SERVICES.map((service, i) => {
            const pos = CARD_POSITIONS[i];
            return (
              <div
                key={service.id}
                className="absolute w-[320px] md:w-[350px] z-10"
                style={{
                  left:      `${pos.x}vw`,
                  top:       `50%`,
                  transform: `translateY(-50%) rotate(${pos.rotate}deg) scale(${pos.scale})`,
                }}
              >
                <ServiceCard service={service} />
              </div>
            );
          })}

          {DECOR.map((d, i) => (
            <div
              key={`decor-${i}`}
              className="absolute rounded-[35%] pointer-events-none blur-[80px]"
              style={{
                left:       d.x,
                top:        d.y,
                width:      d.size,
                height:     d.size,
                background: d.color,
                opacity:    d.opacity,
                transform:  `rotate(${d.rotate}deg)`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Service Card ──────────────────────────────────────────────────────────────
function ServiceCard({ service }: { service: typeof SERVICES[number] }) {
  return (
    <div
      className="group relative p-8 md:p-10 shadow-2xl hover:-translate-y-2 cursor-default transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,168,255,0.15)] overflow-hidden bg-[#0a0a0a] rounded-[2rem] border border-white/5"
    >
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#00A8FF] group-hover:w-full transition-all duration-700 ease-out z-20" />
      
      {/* Immersive Dark Background Image */}
      <div className="absolute inset-0 opacity-10 grayscale group-hover:grayscale-0 transition-all duration-1000 z-0">
        <img 
          src={service.bgImage} 
          alt={`${service.headline} Background`} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
      </div>

      {/* Icon */}
      <div
        className="relative z-10 mb-6 p-4 w-fit rounded-xl transition-all duration-400 group-hover:scale-110 border border-[#00A8FF]/20 bg-[#00A8FF]/5 text-[#00A8FF]"
      >
        {service.icon}
      </div>

      {/* Eyebrow */}
      <span
        className="relative z-10 text-[9px] font-black tracking-[0.4em] uppercase mb-2 block font-sans text-[#00A8FF]"
      >
        // {service.eyebrow}
      </span>

      {/* Headline */}
      <h3
        className="relative z-10 text-xl md:text-2xl font-black uppercase tracking-tighter mb-6 font-display text-white"
      >
        {service.headline}
      </h3>

      {/* Items */}
      <div className="relative z-10 space-y-3 mb-8 border-l border-white/10 pl-4">
        {service.items.map((item, i) => (
          <div key={i} className="flex items-center gap-3 group/item">
            <div
              className="w-1 h-1 rounded-full shrink-0 transition-all duration-300 bg-white/20 group-hover/item:bg-[#00A8FF] group-hover/item:scale-150"
            />
            <span
              className="text-[12px] font-sans text-white/60 group-hover/item:text-white transition-colors"
            >
              {item}
            </span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <Link
        href={service.link}
        className="relative z-10 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 group-hover:gap-4 text-white"
      >
        Explore <ArrowRight size={14} className="text-[#00A8FF]" />
      </Link>
    </div>
  );
}

