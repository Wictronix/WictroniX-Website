'use client';

import { useState, useEffect } from 'react';
import { ArrowRight, MoveRight, ArrowDown } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';

const CARD_DATA = [
  {
    id: 1,
    eyebrow: "For founders, teams, and enterprises",
    headline: "The Execution Layer Between Your Ideas and Growth.",
    subhead: "In the age of AI, everyone has access to the same tools. The gap isn't capability it's the ability to integrate, direct, and execute across domains without dropping the ball.",
    ctaPrimary: "Start a Project",
    ctaSecondary: "See Our Work",
    highlightWord: "Intelligence",
    bgGradient: "from-blue-600/20 via-blue-500/10 to-indigo-600/20",
    visual: (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-1/4 h-64 w-64 rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="absolute bottom-1/4 -left-1/4 h-64 w-64 rounded-full bg-purple-600/20 blur-[100px]" />
        <motion.div 
          animate={{ y: [0, -20, 0], x: [0, 10, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-8 h-20 w-20 border border-white/10 rounded-2xl backdrop-blur-3xl rotate-12"
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-10 h-2 w-2 rounded-full bg-blue-400"
        />
      </div>
    )
  },
  {
    id: 2,
    eyebrow: "Proof of work",
    headline: "₹40L Pipeline. 60 Days. One B2B SaaS Client.",
    subhead: "We don't show credentials. We show outcomes. Browse our work every project has a number attached.",
    ctaPrimary: "Explore Our Work",
    highlightWord: "Performance",
    bgGradient: "from-cyan-600/20 via-teal-500/10 to-emerald-600/20",
    visual: (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,#3b82f6_0,transparent_50%)]" />
        <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
          <motion.path
            d="M0 80 Q 25 20, 50 50 T 100 30"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="0.5"
            animate={{ 
              d: [
                "M0 80 Q 25 20, 50 50 T 100 30",
                "M0 75 Q 30 30, 50 45 T 100 35",
                "M0 80 Q 25 20, 50 50 T 100 30"
              ]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
        <motion.div 
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute right-12 top-1/2 h-16 w-[1px] bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
        />
      </div>
    )
  },
  {
    id: 3,
    eyebrow: "For enterprises & MNCs",
    headline: "Your Embedded Business Development Unit.",
    subhead: "A cross-functional team tech, marketing, strategy operating inside your growth objectives with founder-level accountability.",
    ctaPrimary: "Request a Team Audit",
    highlightWord: "Ecosystems",
    bgGradient: "from-purple-600/20 via-fuchsia-500/10 to-violet-600/20",
    visual: (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:30px_30px]" />
        <motion.div 
          animate={{ opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-blue-500/10"
        />
        <motion.div 
          animate={{ x: [-20, 20, -20] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/5 shadow-[0_0_10px_white/5]"
        />
      </div>
    )
  }
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % CARD_DATA.length);
    }, 4500); // Slightly slower rotation
    return () => clearInterval(timer);
  }, []);

  const getPosition = (i: number) => {
    const relativeIndex = (i - index + CARD_DATA.length) % CARD_DATA.length;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    
    // Position 0: Mid-Right (Entering/Full Opacity)
    if (relativeIndex === 1) {
      return { 
        x: isMobile ? '30%' : '60%', 
        y: isMobile ? '80%' : '40%', 
        scale: isMobile ? 0.4 : 0.7, 
        opacity: 1, 
        zIndex: 10,
        rotate: 20
      };
    }
    // Position 1: Bottom-Right (Active/Large)
    if (relativeIndex === 0) {
      return { 
        x: isMobile ? '-15%' : '-10%', 
        y: isMobile ? '110%' : '80%', 
        scale: isMobile ? 0.7 : 1, 
        opacity: 1, 
        zIndex: 30,
        rotate: 0
      };
    }
    // Position 2: Bottom-Out (Exiting/Full Opacity)
    if (relativeIndex === CARD_DATA.length - 1) {
      return { 
        x: isMobile ? '30%' : '60%', 
        y: isMobile ? '140%' : '110%', 
        scale: isMobile ? 0.4 : 0.7, 
        opacity: 1, 
        zIndex: 10,
        rotate: -20
      };
    }
    // Hidden
    return { x: '100%', y: '80%', scale: 0.5, opacity: 0, zIndex: 0, rotate: 0 };
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden bg-black cursor-default">
      {/* Hero Image */}
      <img
        src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
        alt="Technology"
        className="absolute inset-0 h-full w-full object-cover opacity-40 grayscale"
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-transparent" />

      {/* Left Content */}
      <div className="absolute inset-0 flex flex-col justify-center -mt-80 md:-mt-32 px-8 md:px-16 lg:px-24 pointer-events-none">
        <div className="mb-2 md:mb-4 flex items-center gap-2 md:gap-3">
          <div className="h-[1px] w-4 md:w-8 bg-[#00A8FF]" />
          <span 
            className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] md:tracking-[0.4em] text-[#00A8FF]"
            style={{ fontFamily: '"Google Sans", "Product Sans", sans-serif' }}
          >
            IT Solutions for the Ambitious
          </span>
        </div>
        <h1
          className="font-black tracking-tighter text-white leading-[0.95] md:leading-[0.9] font-display"
          style={{ fontSize: 'clamp(1.5rem, 6vw, 3.5rem)' }}
        >
          We Build <br className="md:hidden" /> Digital
          <br />
          <div className="relative h-[1.1em] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={CARD_DATA[index].highlightWord}
                initial="initial"
                animate="animate"
                exit="exit"
                className="absolute left-0 flex text-[#00A8FF]"
              >
                {CARD_DATA[index].highlightWord.split('').map((char, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      initial: { y: 40, opacity: 0 },
                      animate: { y: 0, opacity: 1 },
                      exit: { y: -40, opacity: 0 }
                    }}
                    transition={{
                      duration: 0.3,
                      delay: i * 0.03,
                      ease: [0.33, 1, 0.68, 1]
                    }}
                    className="inline-block"
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </h1>
      </div>

      {/* Rotating Semi-Circle Cards (Right Bottom) */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-1/2 pointer-events-none">
        {CARD_DATA.map((card, i) => {
          const pos = getPosition(i);
          return (
            <motion.div
              key={card.id}
              initial={false}
              animate={pos}
              transition={{
                x: { type: "spring", stiffness: 40, damping: 20 },
                y: { type: "spring", stiffness: 40, damping: 20 },
                scale: { type: "spring", stiffness: 40, damping: 20 },
                rotate: { type: "spring", stiffness: 40, damping: 20 },
                opacity: { duration: 1.2, ease: "easeInOut" },
                default: { duration: 1.5 }
              }}
              className="absolute right-0 top-0 -translate-y-1/2 w-full max-w-[320px] md:max-w-[450px] p-4 md:p-6 pointer-events-auto"
            >
              <div className={`relative rounded-2xl md:rounded-3xl border border-white/10 overflow-hidden backdrop-blur-2xl p-6 md:p-8 shadow-2xl bg-gradient-to-br ${card.bgGradient} h-[320px] md:h-[420px] flex flex-col`}>
                {/* Visual Background */}
                {card.visual}

                <div className="relative z-10 flex flex-col h-full">
                  <div className="mb-6">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-[#00A8FF]">
                      {card.eyebrow}
                    </span>
                  </div>
                  <h2 className="text-xl md:text-3xl font-bold mb-2 md:mb-4 leading-tight tracking-tight text-white">
                    {card.headline}
                  </h2>
                  <p className="text-sm md:text-sm text-white/50 mb-4 md:mb-8 leading-relaxed line-clamp-3 md:line-clamp-4">
                    {card.subhead}
                  </p>
                  <div className="flex flex-wrap gap-2 md:gap-4 mt-auto">
                    <button className="flex items-center gap-1 md:gap-2 rounded-full bg-white px-4 md:px-6 py-2 md:py-3 text-[10px] md:text-[12px] font-bold text-black transition-transform hover:scale-105">
                      {card.ctaPrimary}
                      <ArrowRight size={14} className="md:w-4 md:h-4" />
                    </button>
                    {card.ctaSecondary && (
                      <button className="flex items-center gap-1 md:gap-2 rounded-full border border-white/20 px-4 md:px-6 py-2 md:py-3 text-[10px] md:text-[12px] font-bold text-white transition-colors hover:bg-white/5">
                        {card.ctaSecondary}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
}
