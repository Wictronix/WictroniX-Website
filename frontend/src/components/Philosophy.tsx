'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Layers, Compass, Zap } from 'lucide-react';

const STEPS = [
  {
    num: "01",
    title: "INTEGRATE",
    body: "The gap isn't tools it's integrating them across tech, marketing, and strategy into one cohesive output.",
    icon: <Layers size={18} />,
    pos: { top: '35%', left: '10%' }
  },
  {
    num: "02",
    title: "DIRECT",
    body: "We bring the strategic direction that turns AI tools into targeted business outcomes.",
    icon: <Compass size={18} />,
    pos: { top: '45%', left: '42%' }
  },
  {
    num: "03",
    title: "EXECUTE",
    body: "We do the work that AI can't finish. Shipping products and generating real pipeline.",
    icon: <Zap size={18} />,
    pos: { top: '35%', left: '75%' }
  }
];

export default function Philosophy() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: titleRef,
    offset: ["start 50%", "start 0%"]
  });

  // Complete the path drawing by 25% of the scroll relative to the title
  const rawPathProgress = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
  const pathLength = useSpring(rawPathProgress, { stiffness: 300, damping: 35 });

  return (
    <section 
      ref={containerRef}
      id="philosophy" 
      className="relative z-10 min-h-[180vh] w-full font-sans bg-inherit"
    >
      <div className="sticky top-0 h-screen w-full flex items-start pt-20 justify-center overflow-hidden">
        {/* The 3D Map Journey (Horizontal Flow) */}
        <div className="relative h-[80vh] w-full max-w-7xl px-8">
          
          {/* Animated Path Line (Horizontal - Passing through circles) */}
          <svg className="absolute inset-0 h-full w-full pointer-events-none overflow-visible" viewBox="0 0 1200 800">
            {/* Background Path */}
            <path
              d="M 120 350 Q 600 50 600 350 T 1080 350"
              fill="none"
              stroke="#1a1a1a"
              strokeWidth="1"
              strokeDasharray="6 6"
              className="opacity-10"
            />
            {/* Active Drawing Path */}
            <motion.path
              d="M 120 350 Q 600 50 600 350 T 1080 350"
              fill="none"
              stroke="#1a1a1a"
              strokeWidth="2"
              style={{ pathLength }}
            />
          </svg>

          {/* Nodes */}
          {STEPS.map((step, i) => {
            // Hyper-fast synchronized triggers all within the first 12%
            const triggers = [0.01, 0.05, 0.1];
            return <Node key={i} step={step} trigger={triggers[i]} progress={scrollYProgress} />;
          })}

          {/* Centered Title */}
          <div ref={titleRef} className="absolute top-0 left-1/2 -translate-x-1/2 text-center pointer-events-none">
             <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[10px] font-bold uppercase tracking-[0.5em] text-black/40 block mb-2 font-display"
            >
              Our Philosophy
            </motion.span>
            <h2 className="text-4xl font-black tracking-tighter text-[#1a1a1a] uppercase italic font-display">
              Execution &gt; Access
            </h2>
          </div>
        </div>
      </div>

      {/* No Spacer - Direct Flow */}

      {/* Final Summary Statement (Slide-in from Right Vertical Line) */}
      <div className="relative w-full h-[40vh] flex flex-col justify-center px-8 md:px-24">
        <div className="relative grid grid-cols-1 md:grid-cols-2 items-center w-full">
          
          {/* 3D Glass Cube (Left Side) */}
          <div className="hidden md:flex justify-center items-center perspective-[1200px] -translate-x-20">
            <motion.div
              animate={{ 
                rotateY: [0, 360],
                rotateX: [0, 360],
                rotateZ: [0, 180, 0]
              }}
              transition={{ 
                duration: 30, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-48 h-48"
            >
              {/* 6 Faces of the Cube */}
              {[
                { transform: 'rotateY(0deg) translateZ(96px)' },
                { transform: 'rotateY(180deg) translateZ(96px)' },
                { transform: 'rotateY(90deg) translateZ(96px)' },
                { transform: 'rotateY(-90deg) translateZ(96px)' },
                { transform: 'rotateX(90deg) translateZ(96px)' },
                { transform: 'rotateX(-90deg) translateZ(96px)' }
              ].map((face, i) => (
                <div
                  key={i}
                  className="absolute inset-0 border border-[#00A8FF]/30 bg-black/60 backdrop-blur-md"
                  style={{ ...face, backfaceVisibility: 'visible' }}
                />
              ))}
              
              {/* Internal Core Light */}
              <div 
                className="absolute inset-0 m-auto w-8 h-8 bg-[#00A8FF]/40 rounded-full blur-xl"
                style={{ transform: 'translateZ(0)' }}
              />
            </motion.div>
          </div>

          {/* Sliding Content (Right Side) */}
          <div className="relative flex items-center justify-end h-full">
            {/* Vertical Anchor Line */}
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              whileInView={{ height: '100%', opacity: 1 }}
              viewport={{ margin: "-50px" }}
              transition={{ duration: 0.8, ease: 'circOut' }}
              className="absolute right-0 top-0 h-full w-[1px] bg-black/20"
            />

            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ margin: "-50px" }}
              transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
              className="mr-8 max-w-2xl text-right"
            >
              <div className="flex flex-col gap-2">
                <p className="text-2xl font-bold leading-none text-black/30 md:text-4xl uppercase tracking-tighter font-display">
                  Agencies sell services.
                </p>
                <p className="text-2xl font-bold leading-none text-black/50 md:text-4xl uppercase tracking-tighter font-display">
                  Consultancies sell strategies.
                </p>
                <p className="text-3xl font-black leading-none text-black md:text-6xl uppercase tracking-tighter font-display mt-2">
                  <span className="text-[#00A8FF]">WictroniX</span> sells outcomes.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Node({ step, trigger, progress }: { step: any, trigger: number, progress: any }) {
  const start = Math.max(0, trigger - 0.04);
  
  // Start 0.8 opacity/scale and pop to 1.0 when line hits
  const opacity = useTransform(progress, [start, trigger], [0.8, 1]);
  const scale = useTransform(progress, [start, trigger], [0.8, 1]);
  const rotateX = useTransform(progress, [start, trigger], [5, 0]);

  return (
    <motion.div
      style={{ 
        top: step.pos.top, 
        left: step.pos.left,
        opacity,
        scale,
        rotateX,
        perspective: '1000px',
        transform: 'translate(-50%, -50%)' // Center the circle on the path
      }}
      className="absolute z-10 w-full max-w-[320px]"
    >
      <div className="relative flex flex-col items-center">
        {/* Node Point (Circle - Path goes through here) */}
        <div className="relative mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#1a1a1a] text-white shadow-xl font-display z-20">
          <span className="text-sm">{step.num}</span>
          {/* Subtle Glow */}
          <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-md animate-pulse" />
        </div>
        
        {/* Content Card (Below the path) */}
        <div className="group rounded-2xl border border-black/5 bg-white/80 p-8 backdrop-blur-xl shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl cursor-default w-full text-black">
          <div className="mb-4 flex items-center gap-3 text-[#00A8FF]/60 group-hover:text-[#00A8FF] transition-all duration-500">
            {step.icon}
            <span className="text-xs font-bold tracking-[0.2em] uppercase font-display">{step.title}</span>
          </div>
          <p className="text-base font-medium leading-relaxed font-sans transition-colors duration-500 text-black/80 group-hover:text-black">
            {step.body}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
