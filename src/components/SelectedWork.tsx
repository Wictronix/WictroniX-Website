'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring, useScroll } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const PROJECTS = [
  {
    metric: "3x Conversion Rate in 45 Days",
    title: "FinTech Scale-up",
    tags: ["Product Design", "AI Integration"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    slug: "fintech-scaleup"
  },
  {
    metric: "₹40L Pipeline in 60 Days",
    title: "B2B SaaS Growth",
    tags: ["Performance Marketing", "Strategy"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2340&auto=format&fit=crop",
    slug: "b2b-saas"
  },
  {
    metric: "99.9% System Uptime",
    title: "Enterprise Cloud Migration",
    tags: ["DevOps", "Infrastructure"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2344&auto=format&fit=crop",
    slug: "enterprise-cloud"
  },
  {
    metric: "200% User Engagement Lift",
    title: "Consumer Social App",
    tags: ["Mobile App", "Retention Strategy"],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2340&auto=format&fit=crop",
    slug: "consumer-social"
  }
];

export default function SelectedWork() {
  return (
    <section id="work" className="relative z-20 w-full bg-[#050505] pt-32 pb-32 rounded-t-[5rem] -mt-24 border-t border-white/5 shadow-none md:shadow-[0_-50px_100px_rgba(0,0,0,0.5)]">
      <div className="relative z-10 mx-auto max-w-7xl px-8">
        {/* Header with 3D Tilt */}
        <div className="mb-12 md:mb-32 text-center flex flex-col items-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#00A8FF]/60 block mb-4 font-display"
          >
            Our Work
          </motion.span>
          
          <div className="perspective-[1000px] relative group">
            <Header3D />
          </div>
        </div>

        {/* Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-10 md:gap-y-[32rem] max-w-5xl mx-auto">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} />
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="mt-20 md:mt-[29rem] relative flex justify-center items-center">
          {/* Cinematic Technical Ribbon (Now Behind) */}
          <div className="absolute w-screen left-1/2 -translate-x-1/2 pointer-events-none opacity-40">
            <CinematicRibbon />
          </div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            viewport={{ once: true }}
            className="group relative z-10 px-12 py-4 overflow-hidden rounded-full transition-all duration-500"
          >
            {/* Button Background & Border */}
            <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10 transition-colors group-hover:bg-[#00A8FF]/10 group-hover:border-[#00A8FF]/30" />
            
            {/* Animated Underline/Accent */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-[#00A8FF] transition-all duration-500 group-hover:w-[60%]" />
            
            <div className="relative flex items-center gap-4">
              <span className="text-xs font-black uppercase tracking-[0.4em] text-white/90 group-hover:text-white transition-colors font-sans">
                Explore Full Archive
              </span>
              <div className="h-[1px] w-6 bg-[#00A8FF]/40 transition-all duration-500 group-hover:w-10 group-hover:bg-[#00A8FF]" />
              <ArrowUpRight className="text-[#00A8FF] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" size={18} />
            </div>
            
            <div className="absolute top-2 right-6 text-[6px] font-mono text-white/10 tracking-widest uppercase">
              WX.V4 // PRT_2026
            </div>
          </motion.button>
        </div>

      </div>
    </section>
  );
}

function CinematicRibbon() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Unique rotation speeds and angles for each ring
  const rotateX1 = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const rotateY1 = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const rotateX2 = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const rotateY2 = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const rotateZ3 = useTransform(scrollYProgress, [0, 1], [0, 420]);

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div ref={containerRef} className="relative h-[400px] w-full perspective-[2000px] flex items-center justify-center pointer-events-none overflow-hidden">
      <motion.div
        style={{ opacity, transformStyle: 'preserve-3d' }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Ring 1: The Outer technical Orbit */}
        <motion.div
          style={{ rotateX: rotateX1, rotateY: rotateY1, transformStyle: 'preserve-3d' }}
          className="absolute w-[400px] h-[400px] rounded-full border border-white/15 flex items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full border-t border-[#00A8FF]/40" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[6px] font-mono text-white/40 tracking-widest uppercase">
            // ORBITAL.SYNC.01
          </div>
        </motion.div>

        {/* Ring 2: The Midground Segmented Ring */}
        <motion.div
          style={{ rotateX: rotateX2, rotateY: rotateY2, transformStyle: 'preserve-3d' }}
          className="absolute w-[280px] h-[280px] rounded-full border border-dashed border-white/20"
        >
          <div className="absolute inset-[-2px] rounded-full border-b-2 border-[#00A8FF]/20" />
        </motion.div>

        {/* Ring 3: The Internal Technical Grid */}
        <motion.div
          style={{ rotateZ: rotateZ3, transformStyle: 'preserve-3d' }}
          className="absolute w-[160px] h-[160px] rounded-full border border-white/15 flex items-center justify-center"
        >
          <div className="grid grid-cols-3 gap-2 opacity-25">
            {Array(9).fill(0).map((_, i) => (
              <div key={i} className="w-2 h-2 bg-white rounded-sm" />
            ))}
          </div>
        </motion.div>

        {/* Atmospheric Glow Center */}
        <div className="absolute w-32 h-32 bg-[#00A8FF]/10 blur-[60px] rounded-full" />
      </motion.div>

      {/* Vertical Scan Lines (Technical Detail) - Constrained Height */}
      <div className="absolute inset-x-0 bottom-0 top-1/4 flex justify-around opacity-15">
        {Array(10).fill(0).map((_, i) => (
          <div key={i} className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/40 to-transparent" />
        ))}
      </div>
    </div>
  );
}

function Header3D() {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Map scroll progress to portal effect values
  // These values create the "flying into screen" effect as we scroll
  const scale = useTransform(scrollYProgress, [0, 0.4], [10, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.4], [0, 0, 1]);
  const blur = useTransform(scrollYProgress, [0, 0.4], ["blur(20px)", "blur(0px)"]);
  const zProgress = useTransform(scrollYProgress, [0, 0.4], [-500, 0]);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);
  const textShadowX = useTransform(mouseX, [-0.5, 0.5], ["-10px", "10px"]);
  const textShadowY = useTransform(mouseY, [-0.5, 0.5], ["-10px", "10px"]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = event.clientX - rect.left;
    const mouseYPos = event.clientY - rect.top;
    x.set(mouseXPos / width - 0.5);
    y.set(mouseYPos / height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.h2 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ 
        rotateX, 
        rotateY, 
        transformStyle: 'preserve-3d',
        textShadow: `${textShadowX} ${textShadowY} 20px rgba(0, 168, 255, 0.2)`
      }}
      className="relative w-full text-xl md:text-5xl font-black tracking-tighter text-white uppercase font-display cursor-default select-none py-2 md:py-10 text-center flex flex-wrap justify-center items-center gap-x-6 md:gap-x-8"
    >
      {[
        { text: "Built.", z: "50px", color: "white", offset: 0 },
        { text: "Shipped.", z: "30px", color: "white", offset: 0.05 },
        { text: "Measured.", z: "70px", color: "#00A8FF", offset: 0.1 }
      ].map((word, i) => (
        <motion.span
          key={i}
          style={{ 
            opacity,
            scale,
            filter: blur,
            z: zProgress,
            transformStyle: 'preserve-3d',
            color: word.color,
            display: 'inline-block'
          }}
          className="relative"
        >
          <span className="inline-block" style={{ transform: `translateZ(${word.z})` }}>
            {word.text}
          </span>
        </motion.span>
      ))}
    </motion.h2>
  );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);
  
  // Parallax offsets for internal elements
  const imgX = useTransform(mouseX, [-0.5, 0.5], ["15px", "-15px"]);
  const imgY = useTransform(mouseY, [-0.5, 0.5], ["15px", "-15px"]);
  const panelX = useTransform(mouseX, [-0.5, 0.5], ["-20px", "20px"]);
  const panelY = useTransform(mouseY, [-0.5, 0.5], ["-20px", "20px"]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = event.clientX - rect.left;
    const mouseYPos = event.clientY - rect.top;
    x.set(mouseXPos / width - 0.5);
    y.set(mouseYPos / height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      data-cursor="explore"
      className={`group relative flex flex-col ${index % 2 !== 0 ? 'md:translate-y-[24rem]' : ''}`}
    >
      {/* Main 3D Stage */}
      <motion.div 
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ 
          rotateX, 
          rotateY, 
          transformStyle: 'preserve-3d',
          perspective: '1200px'
        }}
        className="relative aspect-[4/5] md:aspect-[16/11] w-full cursor-pointer z-10"
      >
        {/* Deep Background Frame */}
        <div className="absolute inset-0 rounded-[2.5rem] border border-white/5 bg-white/[0.02] shadow-2xl transition-all duration-700 group-hover:bg-white/[0.05] group-hover:border-[#00A8FF]/20" />

        {/* Floating Image Layer */}
        <motion.div 
          style={{ 
            x: imgX, 
            y: imgY,
            translateZ: '40px',
            transformStyle: 'preserve-3d'
          }}
          className="absolute inset-4 overflow-hidden rounded-[2rem] shadow-2xl"
        >
          <motion.img 
            src={project.image} 
            alt={project.title}
            className="h-full w-full object-cover"
          />
          {/* Dark Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60" />
        </motion.div>

        {/* Clean Text Overlay */}
        <div 
          style={{ transform: 'translateZ(60px)' }}
          className="absolute bottom-0 left-0 right-0 p-8 flex flex-col justify-end pointer-events-none"
        >
          {/* Internal Metric Badge */}
          <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full w-fit mb-4 shadow-lg">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00A8FF]" />
            <span className="text-[9px] font-bold text-white tracking-[0.15em] uppercase font-display">
              {project.metric}
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-medium text-white tracking-tight mb-2">
            {project.title}
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            {project.tags.map((tag: string, i: number) => (
              <React.Fragment key={i}>
                <span className="text-xs text-white/70">
                  {tag}
                </span>
                {i < project.tags.length - 1 && (
                  <span className="text-white/30 text-[10px]">•</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Floating Geometric Decoration (Z-depth) */}
        <motion.div 
          style={{ translateZ: '150px' }}
          className="absolute -top-4 -right-4 w-24 h-24 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700"
        >
          <div className="absolute inset-0 border-t-2 border-r-2 border-[#00A8FF]/40 rounded-tr-xl" />
          <div className="absolute top-2 right-2 text-[10px] font-mono text-[#00A8FF] font-bold">
            {index + 1}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
