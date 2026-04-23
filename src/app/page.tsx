'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Hero from '@/components/Hero';
import Philosophy from '@/components/Philosophy';
import SelectedWork from '@/components/SelectedWork';
import Services from '@/components/Services';
import Methodology from '@/components/Methodology';
import SocialTrust from '@/components/SocialTrust';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

const RAW_WORDS = [
  'INCLUSIVE', 'INTUITIVE', 'ELEGANT', 'REFINED', 'USEFUL', 
  'THOUGHTFUL', 'BOLD', 'EMPATHETIC', 'CURIOUS', 'COHESIVE', 
  'BALANCED', 'FUNCTIONAL', 'DYNAMIC', 'MINIMAL', 'FLUID',
  'MODERN', 'ROBUST', 'SECURE', 'SCALABLE', 'AGILE'
];

const PASTEL_COLORS = [
  'bg-[#FFB7B2]', 'bg-[#B2FFB7]', 'bg-[#B2B7FF]', 
  'bg-[#FDFD96]', 'bg-[#E0BBE4]', 'bg-[#AEC6CF]',
  'bg-[#FFD1DC]', 'bg-[#F4978E]'
];

// Helper to get randomized items with no adjacent duplicates
const getRandomizedData = (count: number) => {
  let items: {word: string, color: string}[] = [];
  for (let i = 0; i < count; i++) {
    let word = RAW_WORDS[Math.floor(Math.random() * RAW_WORDS.length)];
    // Ensure no adjacent duplicates
    while (items.length > 0 && word === items[items.length - 1].word) {
      word = RAW_WORDS[Math.floor(Math.random() * RAW_WORDS.length)];
    }
    items.push({
      word,
      color: PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)]
    });
  }
  return items;
};

const ADJECTIVES_CONFIG = [
  { direction: -1, y: 70, x: -400 },  // Row 1
  { direction: 1, y: 150, x: 400 },   // Row 2 (Portal Row)
  { direction: -1, y: 230, x: -400 }, // Row 3
  { direction: 1, y: 310, x: 400 },  // Row 4
];

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const heroWrapperRef = useRef<HTMLDivElement>(null);
  const adjSectionRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Generate randomized data once on mount to avoid hydration mismatch
  const [rowContents, setRowContents] = useState<{word: string, color: string}[][]>([]);

  useEffect(() => {
    // Generate 20 words per row to make them feel "endless"
    setRowContents(ADJECTIVES_CONFIG.map(() => getRandomizedData(20)));

    const init = () => {
      if (!heroWrapperRef.current || !adjSectionRef.current) return;

      const ctx = gsap.context(() => {
        // Initial States
        gsap.set(heroWrapperRef.current, { opacity: 1, clipPath: 'circle(100% at 50% 50%)', force3D: true });

        // 1. PINNED TIMELINE: Portal & Word Reveal
        const portalTl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: '+=500vh', // Increased slightly for the rest phase
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        portalTl.to(heroWrapperRef.current, {
          clipPath: `circle(0% at 50% 54%)`, 
          duration: 2, 
          ease: 'none',
          force3D: true,
        }, 0);

        portalTl.fromTo(adjSectionRef.current, 
          { scale: 25 }, 
          { scale: 1, duration: 2, ease: 'none' },
          0
        );

        // Dummy "Rest" phase to keep it pinned for readability
        portalTl.to({}, { duration: 1 }); 

        // Ensure words are visible immediately
        ADJECTIVES_CONFIG.forEach((config, i) => {
          const el = wordsRef.current[i];
          if (el) {
            gsap.set(el, { opacity: 1 });
          }
        });

        // 2. CONTINUOUS MOTION: Horizontal Translation (Unpinned)
        // Extremely slow movement (hardly moving) across a huge scroll area
        ADJECTIVES_CONFIG.forEach((config, i) => {
          const el = wordsRef.current[i];
          if (el) {
            gsap.to(el, {
              x: config.direction * 300, // Reduced distance for slower feel
              ease: 'none',
              scrollTrigger: {
                trigger: wrapperRef.current,
                start: 'top top',
                end: '+=2000vh', // Ultra-long scroll makes it move very slowly
                scrub: 2.5,      // High smoothing for "hardly moving" feel
              }
            });
          }
        });

        // --- INITIAL HERO STATE (WHITE & BLACK BG) ---
        gsap.set([mainRef.current, adjSectionRef.current], { backgroundColor: '#050505' });
        gsap.set(['.theme-text', '#scroll-indicator'], { color: '#ffffff' });
        gsap.set('.nav-theme', { '--nav-color': '#ffffff' });
        gsap.set('.nav-theme-logo', { filter: 'brightness(0) invert(1)' });
        gsap.set('.nav-theme-border', { borderColor: 'rgba(255, 255, 255, 0.2)', backgroundColor: 'rgba(255, 255, 255, 0.2)' });

        // --- 3. THEME TRANSITION (SYNCHRONIZED INVERSION) ---
        // Both Portal and Philosophy sections turn beige together
        // Triggered when Philosophy section is 20% into the viewport
        gsap.to([mainRef.current, adjSectionRef.current], {
          backgroundColor: '#d9d4c7',
          scrollTrigger: {
            trigger: '#philosophy',
            start: 'top 80%', // 20% of the section is visible from the bottom
            end: 'top 75%',   // Complete the transition quickly
            scrub: true,
          }
        });

        // Theme sync for text and navbar
        gsap.to(['.theme-text', '#scroll-indicator'], {
          color: '#1a1a1a',
          scrollTrigger: {
            trigger: '#philosophy',
            start: 'top 80%',
            end: 'top 75%',
            scrub: true,
          }
        });


        gsap.to('.nav-theme', {
          '--nav-color': '#1a1a1a',
          scrollTrigger: {
            trigger: '#philosophy',
            start: 'top 80%',
            end: 'top 78%',
            scrub: true,
          }
        });

        gsap.to('.nav-theme-logo', {
          filter: 'brightness(0) invert(0)',
          scrollTrigger: {
            trigger: '#philosophy',
            start: 'top 80%',
            end: 'top 78%',
            scrub: true,
          }
        });

        gsap.to(['#scroll-indicator', '.nav-theme-border'], {
          borderColor: 'rgba(0, 0, 0, 0.1)',
          backgroundColor: (index, target) => target.classList.contains('nav-theme-border') ? 'rgba(0, 0, 0, 0.2)' : 'transparent',
          scrollTrigger: {
            trigger: '#philosophy',
            start: 'top 80%',
            end: 'top 78%',
            scrub: true,
          }
        });

        // --- 4. WORK THEME (BACK TO DARK) ---
        // We keep the main container beige so Philosophy stays beige, 
        // but we shift the shared UI (text/nav) back to white.
        gsap.to(['.theme-text', '#scroll-indicator'], {
          color: '#ffffff',
          scrollTrigger: {
            trigger: '#work',
            start: 'top 80%',
            end: 'top 75%',
            scrub: true,
          }
        });

        gsap.to('.nav-theme', {
          '--nav-color': '#ffffff',
          scrollTrigger: {
            trigger: '#work',
            start: 'top 80%',
            end: 'top 75%',
            scrub: true,
          }
        });

        gsap.to('.nav-theme-logo', {
          filter: 'brightness(0) invert(1)',
          scrollTrigger: {
            trigger: '#work',
            start: 'top 80%',
            end: 'top 75%',
            scrub: true,
          }
        });

        gsap.to(['#scroll-indicator', '.nav-theme-border'], {
          borderColor: 'rgba(255, 255, 255, 0.2)',
          backgroundColor: (index, target) => target.classList.contains('nav-theme-border') ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
          scrollTrigger: {
            trigger: '#work',
            start: 'top 80%',
            end: 'top 75%',
            scrub: true,
          }
        });

        // --- 5. SERVICES THEME (DARK NAVBAR ON POWDER BLUE) ---
        // Services is now a light powder-blue section, so navbar flips to black.
        gsap.to(['.theme-text', '#scroll-indicator'], {
          color: '#1a1a1a',
          scrollTrigger: {
            trigger: '#work',
            start: 'bottom 80%',
            end: 'bottom 75%',
            scrub: true,
          }
        });

        gsap.to('.nav-theme', {
          '--nav-color': '#1a1a1a',
          scrollTrigger: {
            trigger: '#work',
            start: 'bottom 80%',
            end: 'bottom 75%',
            scrub: true,
          }
        });

        gsap.to('.nav-theme-logo', {
          filter: 'brightness(0) invert(0)',
          scrollTrigger: {
            trigger: '#work',
            start: 'bottom 80%',
            end: 'bottom 75%',
            scrub: true,
          }
        });

        gsap.to(['#scroll-indicator', '.nav-theme-border'], {
          borderColor: 'rgba(0, 0, 0, 0.15)',
          backgroundColor: (index: number, target: Element) => target.classList.contains('nav-theme-border') ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
          scrollTrigger: {
            trigger: '#work',
            start: 'bottom 80%',
            end: 'bottom 75%',
            scrub: true,
          }
        });

        // --- 6. METHODOLOGY THEME (BACK TO WHITE NAVBAR ON DARK) ---
        gsap.to(['.theme-text', '#scroll-indicator'], {
          color: '#ffffff',
          scrollTrigger: {
            trigger: '#methodology',
            start: 'top 30%',
            end: 'top 25%',
            scrub: true,
          }
        });

        gsap.to('.nav-theme', {
          '--nav-color': '#ffffff',
          scrollTrigger: {
            trigger: '#methodology',
            start: 'top 30%',
            end: 'top 25%',
            scrub: true,
          }
        });

        gsap.to('.nav-theme-logo', {
          filter: 'brightness(0) invert(1)',
          scrollTrigger: {
            trigger: '#methodology',
            start: 'top 30%',
            end: 'top 25%',
            scrub: true,
          }
        });

        gsap.to(['#scroll-indicator', '.nav-theme-border'], {
          borderColor: 'rgba(255, 255, 255, 0.2)',
          backgroundColor: (index: number, target: Element) => target.classList.contains('nav-theme-border') ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
          scrollTrigger: {
            trigger: '#methodology',
            start: 'top 30%',
            end: 'top 25%',
            scrub: true,
          }
        });

        // --- 7. SOCIAL TRUST THEME (BLACK NAVBAR ON BEIGE) ---
        gsap.to(['.theme-text', '#scroll-indicator'], {
          color: '#000000',
          scrollTrigger: {
            trigger: '#social-trust',
            start: 'top 80%',
            end: 'top 75%',
            scrub: true,
          }
        });

        gsap.to('.nav-theme', {
          '--nav-color': '#000000',
          scrollTrigger: {
            trigger: '#social-trust',
            start: 'top 80%',
            end: 'top 75%',
            scrub: true,
          }
        });

        gsap.to('.nav-theme-logo', {
          filter: 'brightness(0) contrast(100%)', // Pure black filter
          scrollTrigger: {
            trigger: '#social-trust',
            start: 'top 80%',
            end: 'top 75%',
            scrub: true,
          }
        });

        gsap.to(['#scroll-indicator', '.nav-theme-border'], {
          borderColor: 'rgba(0, 0, 0, 0.2)',
          backgroundColor: (index: number, target: Element) => target.classList.contains('nav-theme-border') ? 'rgba(0, 0, 0, 0.1)' : 'transparent',
          scrollTrigger: {
            trigger: '#social-trust',
            start: 'top 80%',
            end: 'top 75%',
            scrub: true,
          }
        });

        // --- 8. CTA SECTION THEME (BACK TO WHITE NAVBAR ON DARK) ---
        gsap.to(['.theme-text', '#scroll-indicator'], {
          color: '#ffffff',
          scrollTrigger: {
            trigger: '#cta-section',
            start: 'top 80%',
            end: 'top 75%',
            scrub: true,
          }
        });

        gsap.to('.nav-theme', {
          '--nav-color': '#ffffff',
          scrollTrigger: {
            trigger: '#cta-section',
            start: 'top 80%',
            end: 'top 75%',
            scrub: true,
          }
        });

        gsap.to('.nav-theme-logo', {
          filter: 'brightness(0) invert(1)',
          scrollTrigger: {
            trigger: '#cta-section',
            start: 'top 80%',
            end: 'top 75%',
            scrub: true,
          }
        });

        gsap.to(['#scroll-indicator', '.nav-theme-border'], {
          borderColor: 'rgba(255, 255, 255, 0.2)',
          backgroundColor: (index: number, target: Element) => target.classList.contains('nav-theme-border') ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
          scrollTrigger: {
            trigger: '#cta-section',
            start: 'top 80%',
            end: 'top 75%',
            scrub: true,
          }
        });
      });

      return () => ctx.revert();
    };

    const timeout = setTimeout(() => {
      init();
      // Double refresh to catch late layout shifts
      ScrollTrigger.refresh();
      setTimeout(() => ScrollTrigger.refresh(), 1000);
    }, 600);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <main ref={mainRef} className="relative w-full bg-[#060606]">
      {/* 1. CINEMATIC PORTAL SECTION */}
      {/* ── Pinned scroll-animation wrapper ── */}
      <section id="portal" ref={wrapperRef} className="relative h-screen w-full">
        
        {/* Layer 1 (Bottom) — Dynamic Words Section */}
        <div
          ref={adjSectionRef}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#060606] overflow-hidden"
        >
          {/* Tagline */}
          <div className="absolute top-[15%] text-center">
            <p className="theme-text text-lg md:text-xl font-medium text-transparent bg-clip-text bg-gradient-to-br from-white to-white/30 max-w-xl leading-snug font-display">
              Empowering the digital frontier <br /> 
              with innovative solutions
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 w-full">
            {rowContents.map((row, i) => (
              <div 
                key={i} 
                ref={el => { wordsRef.current[i] = el; }}
                className="flex items-center gap-4 md:gap-6 whitespace-nowrap text-2xl md:text-[43px] font-black tracking-tighter lowercase"
              >
                {row.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 md:gap-6">
                    <span className="theme-text text-white inline-block font-display" style={{ willChange: 'color' }}>
                      {item.word}
                    </span>
                    <div className={`h-[11px] w-[11px] rounded-full ${item.color} opacity-80 shadow-[0_0_10px_rgba(255,255,255,0.1)]`} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Layer 2 (Top) — Hero Section wrapper for clipping */}
        <div 
          ref={heroWrapperRef}
          className="absolute inset-0 z-20 pointer-events-none"
          style={{ 
            clipPath: 'circle(100% at 50% 54%)', 
            pointerEvents: 'auto',
            willChange: 'clip-path' 
          }}
        >
          <Hero />
        </div>

        {/* Layer 3 (Sticky) — Persistent Tagline & Scroll Indicator */}
        <div className="absolute bottom-0 left-0 right-0 z-30 p-8 md:p-12 pointer-events-none flex justify-between items-end">
          {/* Sticky Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="max-w-[180px] md:max-w-sm"
          >
            <p 
              className="theme-text text-xs md:text-lg text-white/40 leading-tight"
              style={{ fontFamily: '"Google Sans", "Product Sans", sans-serif' }}
            >
              WictroniX is the <span className="theme-text text-white">execution layer</span> between <br />
              your ideas and <span className="theme-text text-white">outcomes.</span>
            </p>
          </motion.div>

        </div>
      </section>

      <div>
        <Philosophy />
      </div>

      <div className="relative z-20 shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
        <SelectedWork />
      </div>

      <div id="services" className="relative z-10 md:-mt-[100vh]">
        <Services />
      </div>

      <div id="methodology" className="relative z-20 mt-0 md:mt-[500vh]">
        <Methodology />
      </div>

      <SocialTrust />

      <div id="cta-section">
        <CTASection />
      </div>

      <Footer />

      {/* Global Sticky Scroll Indicator */}
      <div className="fixed bottom-8 right-8 md:bottom-12 md:right-12 z-[100] pointer-events-none">
        <div
          id="scroll-indicator"
          className="group flex h-10 w-10 md:h-16 md:w-16 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/20 backdrop-blur-md hover:border-[#00A8FF]/60 hover:bg-white/5 pointer-events-auto"
        >
          <ArrowDown
            size={14}
            className="theme-text text-white/50 transition-transform duration-500 group-hover:translate-y-1 group-hover:text-[#00A8FF] md:hidden"
          />
          <ArrowDown
            size={20}
            className="theme-text text-white/50 transition-transform duration-500 group-hover:translate-y-1 group-hover:text-[#00A8FF] hidden md:block"
          />
        </div>
      </div>
    </main>
  );
}
