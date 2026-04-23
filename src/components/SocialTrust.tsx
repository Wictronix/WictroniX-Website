'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Quote, X, ChevronLeft, ChevronRight, Play, Globe, Users, TrendingUp, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LOGOS = [
  { name: 'FINTECH', icon: <Globe size={24} /> },
  { name: 'AI.CORE', icon: <Zap size={24} /> },
  { name: 'CLOUD.SYS', icon: <TrendingUp size={24} /> },
  { name: 'B2B.SCALE', icon: <Users size={24} /> },
  { name: 'SaaS.X', icon: <Globe size={24} /> },
  { name: 'TECH.FLOW', icon: <Zap size={24} /> },
];

const METRICS = [
  { value: 50, suffix: '+', label: 'Global Partners', prefix: '' },
  { value: 99, suffix: '%', label: 'Client Retention', prefix: '' },
  { value: 4, suffix: 'B+', label: 'User Reach', prefix: '₹' },
  { value: 12, suffix: 'x', label: 'Average Growth', prefix: '' },
];

const TESTIMONIALS = [
  {
    quote: "WictroniX didn't just build our product; they engineered our entire growth trajectory. Their execution model is unparalleled.",
    name: "Alex Rivera",
    title: "CTO",
    company: "NexGen Finance",
    image: "https://i.pravatar.cc/150?u=alex"
  },
  {
    quote: "The speed and precision of their delivery transformed our legacy systems into a high-performance ecosystem in weeks.",
    name: "Sarah Chen",
    title: "Head of Product",
    company: "CloudVantage",
    image: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    quote: "Rarely do you find an agency that understands the intersection of deep tech and human-centric design so perfectly.",
    name: "Marcus Thorne",
    title: "Founder",
    company: "Aether AI",
    image: "https://i.pravatar.cc/150?u=marcus"
  },
  {
    quote: "Their methodology allowed us to scale from zero to 100k users without a single infrastructure bottleneck.",
    name: "Elena Vance",
    title: "COO",
    company: "Velocity.io",
    image: "https://i.pravatar.cc/150?u=elena"
  },
  {
    quote: "Working with WictroniX is like having an elite SWAT team for your digital infrastructure. Pure execution.",
    name: "David Park",
    title: "Technical Lead",
    company: "Orbit Systems",
    image: "https://i.pravatar.cc/150?u=david"
  }
];

export default function SocialTrust() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const title3DRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });

  return (
    <section id="social-trust" ref={sectionRef} className="relative py-32 overflow-hidden bg-[#F5F5F0]">
      <div className="mx-auto max-w-7xl px-8 mb-24">
        {/* Title and 2x2 Metrics Grid Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center mb-32">
          
          {/* Header (Left Side) */}
          <div className="max-w-lg">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#00A8FF]/60 font-display block mb-4"
            >
              Social Trust
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-black via-black to-black/40 leading-none tracking-tighter uppercase font-display mb-6"
            >
              Trusted by <br />
              Industry Leaders.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-black/60 font-sans text-sm md:text-lg leading-relaxed"
            >
              We partner with forward-thinking enterprises and high-growth startups to engineer scalable ecosystems and accelerate digital transformation.
            </motion.p>
          </div>

          {/* Premium Metrics 2x2 Box (Right Side) */}
          <div className="relative w-full group">
            <div className="relative grid grid-cols-2 gap-0 rounded-[2rem] border border-white/5 overflow-hidden shadow-2xl bg-black">
              {/* Background Image */}
              <img 
                src="/premium_tech_bg.png" 
                alt="Tech Background" 
                className="absolute inset-0 w-full h-full object-cover opacity-100 z-0"
              />
              <div className="absolute inset-0 bg-black/30 z-0" />
              
              {/* Structured Dividers for 2x2 */}
              <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white/20 to-transparent z-10" />
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />
              
              {METRICS.map((metric, i) => (
                <div key={i} className="relative p-8 md:p-12 flex flex-col items-center md:items-start justify-center overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex items-baseline gap-1 font-display text-4xl md:text-5xl font-black text-white tracking-tighter leading-none mb-2">
                      {metric.prefix && <span className="text-white/20 text-xl">{metric.prefix}</span>}
                      <Counter value={metric.value} isInView={isInView} />
                      <span className="text-[#00A8FF] text-2xl">{metric.suffix}</span>
                    </div>
                    <p className="text-sm font-black uppercase tracking-[0.2em] text-white/40">
                      {metric.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* External Tech Accents */}
            <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-[#00A8FF]/40 rounded-tl-sm z-10" />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-[#00A8FF]/40 rounded-br-sm z-10" />
          </div>
        </div>

        {/* Logo Marquee Strips */}
        <div 
          className="max-w-4xl mx-auto border-y border-black/5 py-6 mb-24 overflow-hidden flex flex-col gap-6"
          style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
        >
          <MarqueeStrip logos={LOGOS} direction="left" duration={40} />
          <MarqueeStrip logos={LOGOS} direction="right" duration={55} />
          <MarqueeStrip logos={LOGOS} direction="left" duration={70} />
        </div>

        {/* Background Title behind cards */}
        <div className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0 overflow-hidden">
          <motion.h2 
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 0.03 }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className="text-[12vw] font-black uppercase tracking-[-0.05em] text-black leading-none whitespace-nowrap"
          >
            Testimonials
          </motion.h2>
        </div>

        {/* Scattered Testimonials (Desktop) */}
        <div className="hidden md:block relative w-full h-[800px] -mt-8 overflow-visible">
          <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[800px] h-full perspective-[2000px] z-10">
            {TESTIMONIALS.slice(0, 5).map((testimonial, i) => (
              <MagazineCard 
                key={i} 
                testimonial={testimonial} 
                index={i} 
                isActive={activeIndex === i}
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>

        {/* Stacked Testimonials (Mobile) */}
        <div className="md:hidden flex flex-col gap-6 w-full -mt-8 relative z-10 px-4">
          {TESTIMONIALS.slice(0, 3).map((testimonial, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative w-full p-8 rounded-sm bg-[#1a1a1a] shadow-xl border border-white/5"
            >
              <div className="mb-6">
                <Quote className="w-6 h-6 text-[#00A8FF] opacity-40" />
              </div>
              <h3 className="text-sm text-white font-medium leading-[1.6] italic mb-8">
                &ldquo;{testimonial.quote}&rdquo;
              </h3>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  className="w-10 h-10 rounded-full border border-white/10" 
                  alt="Avatar"
                />
                <div>
                  <h4 className="text-xs font-black text-white uppercase tracking-wider font-display">
                    {testimonial.name}
                  </h4>
                  <p className="text-[9px] uppercase tracking-widest text-white/40 mt-1 font-display">
                    {testimonial.title} // {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {videoUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
          >
            <button onClick={() => setVideoUrl(null)} className="absolute top-8 right-8 text-white/40 hover:text-white">
              <X size={40} />
            </button>
            <div className="w-full max-w-4xl aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black">
              <video src={videoUrl} controls autoPlay className="w-full h-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function MagazineCard({ testimonial, index, isActive, onClick }: { 
  testimonial: any, 
  index: number, 
  isActive: boolean,
  onClick: () => void
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current && window.innerWidth >= 768) {
      // Scattered logic: cards appear at varied angles and positions (Centered)
      const config = [
        { x: -150, y: -20, rot: -15, delay: 0 },
        { x: 150, y: -80, rot: 10, delay: 0 }, // Moved lower
        { x: -80, y: -350, rot: -5, delay: 0 },
        { x: -380, y: -200, rot: -20, delay: 0 }, // Far left, behind
        { x: 380, y: -250, rot: 18, delay: 0 },  // Far right, behind
      ];
      
      const { x: xDest, y: yDest, rot, delay } = config[index % config.length];

      gsap.fromTo(cardRef.current,
        {
          y: 150,
          rotationZ: rot * 1.5,
          opacity: 0,
        },
        {
          x: xDest,
          y: yDest,
          rotationZ: rot,
          opacity: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
            end: 'top 55%',
            scrub: 1.2,
          }
        }
      );
    }
  }, [index]);

  const hoverX = index % 2 === 0 ? -250 : 250;

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[320px] md:w-[450px] overflow-visible"
      style={{ 
        willChange: 'transform, opacity',
        zIndex: isActive ? 100 : 10 + index,
        transformStyle: 'preserve-3d'
      }}
    >
      <motion.div
        animate={{ 
          scale: isActive ? 1.1 : 1, 
          x: isActive ? hoverX : 0, 
          rotateZ: isActive ? 0 : undefined,
          y: isActive ? -20 : 0,
        }}
        transition={{ duration: 0.4, ease: "circOut" }}
        className="relative w-full p-10 rounded-sm bg-[#1a1a1a] shadow-[20px_20px_60px_rgba(0,0,0,0.4)] border border-white/5 overflow-hidden cursor-pointer group"
      >
        {/* Editorial Details */}
        <div className="flex justify-between items-start mb-8">
          <Quote className="w-8 h-8 text-[#00A8FF] opacity-20 group-hover:opacity-100 transition-opacity" />
        </div>

        <h3 className="text-sm md:text-base text-white font-medium leading-[1.6] italic mb-10 group-hover:text-white transition-colors">
          &ldquo;{testimonial.quote}&rdquo;
        </h3>
        
        <div className="flex items-center gap-4">
          <img 
            src={testimonial.image} 
            className="w-12 h-12 rounded-full transition-all duration-500 border border-white/10" 
            alt="Avatar"
          />
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider font-display">
              {testimonial.name}
            </h4>
            <p className="text-[9px] uppercase tracking-widest text-white/40 mt-1 font-display">
              {testimonial.title} // {testimonial.company}
            </p>
          </div>
        </div>

        {/* Decorative Magazine Corner */}
        <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none">
          <div className="absolute top-4 right-4 w-2 h-2 bg-[#00A8FF]/20 rounded-full group-hover:scale-150 group-hover:bg-[#00A8FF] transition-all" />
        </div>
      </motion.div>
    </div>
  );
}


function MarqueeStrip({ direction, duration, logos }: { direction: 'left' | 'right', duration: number, logos: typeof LOGOS }) {
  return (
    <div className="flex overflow-hidden select-none py-2">
      <div className={`flex items-center gap-20 whitespace-nowrap w-max min-w-full animate-marquee${direction === 'right' ? '-reverse' : ''}`} 
           style={{ '--duration': `${duration}s` } as any}>
        {[...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos].map((logo, j) => (
          <div key={j} className="flex items-center gap-4 opacity-100 cursor-default">
            <div className="text-black">{logo.icon}</div>
            <span className="text-xl font-black uppercase tracking-tighter text-black font-display">
              {logo.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Counter({ value, isInView }: { value: number, isInView: boolean }) {
  const countRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (isInView && countRef.current) {
      gsap.to({ val: 0 }, {
        val: value,
        duration: 2.5,
        ease: 'power3.out',
        onUpdate: function() {
          if (countRef.current) countRef.current.textContent = Math.floor(this.targets()[0].val).toString();
        }
      });
    }
  }, [isInView, value]);
  return <span ref={countRef}>0</span>;
}
