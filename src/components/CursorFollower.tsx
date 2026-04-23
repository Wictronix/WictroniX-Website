'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';

export default function CursorFollower() {
  const [cursorType, setCursorType] = useState<'default' | 'hover' | 'invert' | 'link' | 'hide' | 'philosophy' | 'explore' | 'methodology'>('default');
  const [activeSection, setActiveSection] = useState<string>('');
  
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for the outer ring
  const springConfig = { damping: 25, stiffness: 250, restDelta: 0.001 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  // Lagging rings for philosophy section
  const ring2X = useSpring(mouseX, { damping: 30, stiffness: 150 });
  const ring2Y = useSpring(mouseY, { damping: 30, stiffness: 150 });
  
  const ring3X = useSpring(mouseX, { damping: 35, stiffness: 100 });
  const ring3Y = useSpring(mouseY, { damping: 35, stiffness: 100 });

  useEffect(() => {
    const updateCursorState = (x: number, y: number) => {
      const element = document.elementFromPoint(x, y);
      const target = element as HTMLElement;
      const section = target?.closest('section') || target?.closest('footer');
      const nav = target?.closest('nav');
      const sectionId = section?.id || (nav ? 'nav' : '');
      setActiveSection(sectionId);

      const isInteractive = target?.closest('button') || 
                            target?.closest('a') || 
                            target?.closest('[data-cursor="hover"]');

      if (target?.closest('[data-cursor="explore"]')) {
        setCursorType('explore');
      } else if (isInteractive) {
        setCursorType('hover');
      } else if (sectionId === 'methodology') {
        setCursorType('methodology');
      } else if (sectionId === 'philosophy' || sectionId === 'social-trust' || sectionId === 'services') {
        setCursorType('philosophy');
      } else {
        setCursorType('default');
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      updateCursorState(e.clientX, e.clientY);
    };

    const handleScroll = () => {
      updateCursorState(mouseX.get(), mouseY.get());
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [mouseX, mouseY]);

  // Allow cursor on hero, portal, nav, philosophy, work, or when hovering interactive elements
  const isCursorActive = activeSection === 'hero' || activeSection === 'portal' || activeSection === 'nav' || activeSection === 'philosophy' || activeSection === 'methodology' || activeSection === 'social-trust' || activeSection === 'work' || activeSection === 'services' || activeSection === 'cta-section' || activeSection === 'footer' || cursorType === 'hover' || cursorType === 'explore';
  
  if (!isCursorActive) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block">
      {/* Outer Ring 1 (Main / Explore) */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          mixBlendMode: cursorType === 'invert' ? 'difference' : 'normal',
        }}
        animate={{
          width: cursorType === 'explore' ? 80 : cursorType === 'hover' ? 60 : 32,
          height: cursorType === 'explore' ? 80 : cursorType === 'hover' ? 60 : 32,
          borderColor: cursorType === 'philosophy' ? '#000000' : '#ffffff',
          backgroundColor: cursorType === 'explore' ? '#ffffff' : 'rgba(255, 255, 255, 0)',
        }}
        transition={{
          type: "spring", 
          damping: 30, 
          stiffness: 250,
          mass: 0.5
        }}
        className="absolute rounded-full border-[1px] will-change-transform flex items-center justify-center overflow-hidden"
      >
        <AnimatePresence>
          {cursorType === 'explore' && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-[8px] font-black tracking-widest text-black uppercase font-display"
            >
              Explore
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Lagging Ring 2 (Editorial Sections) */}
      <motion.div
        style={{
          x: ring2X,
          y: ring2Y,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: 24,
          height: 24,
          opacity: cursorType === 'philosophy' ? 0.8 : 0,
          scale: cursorType === 'philosophy' ? 1 : 0,
          borderColor: '#000000',
        }}
        className="absolute rounded-full border-[1.5px] pointer-events-none"
      />

      {/* Lagging Ring 3 (Editorial Sections) */}
      <motion.div
        style={{
          x: ring3X,
          y: ring3Y,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: 16,
          height: 16,
          opacity: cursorType === 'philosophy' ? 0.6 : 0,
          scale: cursorType === 'philosophy' ? 1 : 0,
          borderColor: '#000000',
        }}
        className="absolute rounded-full border-[1px] pointer-events-none"
      />

      {/* Inner Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: (cursorType === 'hover' || cursorType === 'philosophy' || cursorType === 'explore') ? 0 : 1,
          opacity: (cursorType === 'hover' || cursorType === 'philosophy' || cursorType === 'explore') ? 0 : 1,
          backgroundColor: '#00A8FF',
        }}
        className="absolute h-1.5 w-1.5 rounded-full z-10"
      />
    </div>
  );
}
