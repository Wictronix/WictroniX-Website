'use client';

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { Play, X, ChevronLeft, ChevronRight, Quote, ExternalLink } from 'lucide-react';

const LinkedInIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const LOGOS = [
  { name: 'TechScale', icon: '⚡' },
  { name: 'GrowthAI', icon: '🧠' },
  { name: 'FinFlow', icon: '💳' },
  { name: 'CloudNet', icon: '☁️' },
  { name: 'DataCore', icon: '📊' },
  { name: 'Nexus IT', icon: '🌐' },
  { name: 'Vortex', icon: '🌀' },
  { name: 'Apex Solutions', icon: '🏔️' },
];

const METRICS = [
  { value: 50, suffix: '+', label: 'Projects Shipped' },
  { value: 4, suffix: '', label: 'Countries Served' },
  { value: 2, prefix: '₹', suffix: 'Cr+', label: 'Revenue Generated for Clients' },
  { value: 12, suffix: '+', label: 'Industries Served' },
];

const TESTIMONIALS = [
  {
    id: 1,
    quote: "WictroniX didn't just build our platform—they generated ₹40L in pipeline within 60 days. They think like co-founders, not vendors.",
    name: "Arjun Mehta",
    title: "Founder & CEO",
    company: "FinTech Scale-up",
    tags: ["Tech", "Strategy"],
    link: "https://linkedin.com/posts/arjun-mehta-wictronix",
    image: "https://i.pravatar.cc/150?u=arjun",
    video: "https://www.w3schools.com/html/mov_bbb.mp4" // Placeholder video
  },
  {
    id: 2,
    quote: "Their execution speed is unmatched. We went from concept to a fully functional AI-driven dashboard in under 3 weeks. Incredible precision.",
    name: "Sarah Chen",
    title: "Head of Product",
    company: "GrowthAI",
    tags: ["AI", "Enterprise"],
    link: "https://linkedin.com/posts/sarah-chen-wictronix",
    image: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    id: 3,
    quote: "The team at WictroniX understands the bridge between code and commerce. Our conversion rates tripled after their UX overhaul.",
    name: "David Ross",
    title: "CMO",
    company: "Nexus IT",
    tags: ["Marketing", "UX"],
    link: "https://linkedin.com/posts/david-ross-wictronix",
    image: "https://i.pravatar.cc/150?u=david"
  }
];

export default function SocialTrust() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });

  // Use static transformations for strips to avoid Hydration Mismatch
  const strip1 = LOGOS;
  const strip2 = [...LOGOS].reverse();
  const strip3 = LOGOS.slice(3).concat(LOGOS.slice(0, 3));
  const strip4 = LOGOS.slice(5).concat(LOGOS.slice(0, 5));

  return (
    <section 
      ref={sectionRef}
      id="social-trust"
      className="relative py-48 bg-[#fdfbf7] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        {/* Header - Editorial Style */}
        <div className="mb-32 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-[10px] font-bold uppercase tracking-[0.6em] text-blue-600 block mb-6 font-display"
            >
              The Trust Network
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-8xl font-black tracking-tighter text-black uppercase font-display leading-[0.85]"
            >
              Building the <br />
              <span className="text-black/10">Future with</span> <br />
              Global Teams
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-xs"
          >
            <p className="text-lg text-black/50 font-sans leading-relaxed">
              From early-stage scaleups to established enterprises, we've deployed integrated squads that ship revenue-generating outcomes.
            </p>
          </motion.div>
        </div>

        {/* Sub-section A: 4-Strip Marquee */}
        <div className="mb-32 -mx-8 relative">
          <div className="flex flex-col gap-2">
            <MarqueeStrip direction="left" duration={80} logos={strip1} />
            <MarqueeStrip direction="right" duration={120} logos={strip2} />
            <MarqueeStrip direction="left" duration={100} logos={strip3} />
            <MarqueeStrip direction="right" duration={140} logos={strip4} />
          </div>
          
          {/* Fading Edges */}
          <div className="absolute inset-y-0 left-0 w-64 bg-gradient-to-r from-[#fdfbf7] to-transparent z-20 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-64 bg-gradient-to-l from-[#fdfbf7] to-transparent z-20 pointer-events-none" />
        </div>

        {/* Sub-section B: Refined Metrics Grid */}
        <div className="mb-48 grid grid-cols-1 md:grid-cols-4 border-y border-black/5">
          {METRICS.map((metric, i) => (
            <div key={i} className={`flex flex-col gap-4 p-12 group transition-colors duration-500 hover:bg-black/[0.02] ${
              i !== METRICS.length - 1 ? 'md:border-r border-black/5' : ''
            }`}>
              <div className="flex flex-col">
                <div className="flex items-baseline font-display text-5xl md:text-6xl font-black text-black tracking-tighter mb-4">
                  {metric.prefix && <span className="text-blue-600/30 mr-1">{metric.prefix}</span>}
                  <Counter value={metric.value} isInView={isInView} />
                  <span className="text-blue-600">{metric.suffix}</span>
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/30 group-hover:text-blue-600 transition-colors duration-500 font-display">
                  {metric.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Sub-section C: Premium Testimonial Showcase */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTestimonial}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
            >
              {/* Left Side: Large Quote & Author */}
              <div className="md:col-span-7 flex flex-col gap-12">
                <Quote className="text-blue-600 w-16 h-16 opacity-20" />
                
                <h3 className="text-2xl md:text-3xl font-medium text-black leading-[1.2] italic tracking-tight">
                  "{TESTIMONIALS[activeTestimonial].quote}"
                </h3>

                <div className="flex items-center gap-6">
                  <div className="relative">
                    <img 
                      src={TESTIMONIALS[activeTestimonial].image} 
                      alt={TESTIMONIALS[activeTestimonial].name}
                      className="w-20 h-20 rounded-2xl object-cover grayscale"
                    />
                    <div className="absolute inset-0 rounded-2xl border border-black/5" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-black uppercase tracking-tighter font-display">
                      {TESTIMONIALS[activeTestimonial].name}
                    </h4>
                    <p className="text-sm text-black/40 font-medium">
                      {TESTIMONIALS[activeTestimonial].title} @ <span className="text-black">{TESTIMONIALS[activeTestimonial].company}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side: Visual/Video Card */}
              <div className="md:col-span-5 relative group">
                <div className="relative aspect-video rounded-[2rem] overflow-hidden bg-black/5 border border-black/5 group-hover:border-blue-600/20 transition-all duration-700">
                  {TESTIMONIALS[activeTestimonial].video ? (
                    <div className="absolute inset-0 cursor-pointer" onClick={() => setVideoUrl(TESTIMONIALS[activeTestimonial].video!)}>
                      <img 
                        src={TESTIMONIALS[activeTestimonial].image} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-60"
                        alt="Thumbnail"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-500">
                          <Play className="fill-white ml-1" size={24} />
                        </div>
                      </div>
                      <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white">
                        <span className="text-xs font-bold uppercase tracking-widest block mb-1">Impact Case Study</span>
                        <span className="text-sm font-medium opacity-80 italic">Click to watch video story</span>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 p-12 flex flex-col justify-center items-center text-center">
                      <div className="w-20 h-20 rounded-3xl bg-blue-50 flex items-center justify-center text-blue-600 mb-8">
                        <LinkedInIcon size={32} />
                      </div>
                      <p className="text-black/40 font-sans text-sm mb-8 leading-relaxed">
                        Read the full strategic breakdown of this partnership on LinkedIn.
                      </p>
                      <a 
                        href={TESTIMONIALS[activeTestimonial].link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-blue-600 transition-colors"
                      >
                        Open Post
                      </a>
                    </div>
                  )}
                </div>

                {/* Carousel Navigation */}
                <div className="absolute -bottom-6 right-0 flex gap-3">
                  <button 
                    onClick={() => setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                    className="w-12 h-12 rounded-full border border-black/5 bg-white flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-lg"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button 
                    onClick={() => setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)}
                    className="w-12 h-12 rounded-full border border-black/5 bg-white flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-lg"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {videoUrl && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          >
            <button 
              onClick={() => setVideoUrl(null)}
              className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors"
            >
              <X size={48} />
            </button>
            <div className="w-full max-w-5xl aspect-video rounded-[2rem] overflow-hidden bg-black shadow-2xl border border-white/10">
              <video src={videoUrl} controls autoPlay className="w-full h-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          animation: marquee var(--duration, 40s) linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse var(--duration, 40s) linear infinite;
        }
        .pause-marquee {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}

function MarqueeStrip({ direction = 'left', duration = 40, logos }: { direction?: 'left' | 'right', duration?: number, logos: typeof LOGOS }) {
  return (
    <div className="flex overflow-hidden group select-none py-2" style={{ '--duration': `${duration}s` } as any}>
      <div className={`flex ${direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse'} group-hover:pause-marquee whitespace-nowrap`}>
        {[...logos, ...logos, ...logos].map((logo, i) => (
          <div 
            key={i} 
            className="mx-16 flex items-center gap-4 opacity-100 transition-all duration-700 cursor-default"
          >
            <span className="text-4xl filter drop-shadow-sm">{logo.icon}</span>
            <span className="text-2xl font-black uppercase tracking-tighter text-black font-display">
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
      const obj = { val: 0 };
      gsap.to(obj, {
        val: value,
        duration: 2,
        ease: 'power3.out',
        onUpdate: () => {
          if (countRef.current) {
            countRef.current.textContent = Math.floor(obj.val).toString();
          }
        }
      });
    }
  }, [isInView, value]);

  return <span ref={countRef}>0</span>;
}
