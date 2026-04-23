'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { name: 'About Us', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Work', href: '#work' },
  { name: 'Enterprise', href: '#enterprise' },
  { name: 'Insights', href: '#insights' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      // Show navbar when scrolling up or near top
      if (currentY < lastScrollY.current || currentY < 80) {
        setVisible(true);
      } else {
        // Hide when scrolling down
        setVisible(false);
        setIsOpen(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2 z-10">
            {/* Blue Circle Logo */}
            <Image 
              src="/wx_logos/wx.png" 
              alt="WictroniX Icon" 
              width={32} 
              height={32} 
              className="h-8 w-auto object-contain"
            />
            {/* Vertical Separator */}
            <div className="nav-theme-border h-5 w-[1px] bg-white/20 mx-1" />
            {/* Inverted Text Part from SVG */}
            <div className="relative overflow-hidden h-8 w-28">
              <Image 
                src="/wx_logos/main_logo.svg" 
                alt="WictroniX Text" 
                width={140} 
                height={35} 
                className="nav-theme-logo absolute left-[-32px] h-8 w-auto max-w-none brightness-0 invert"
              />
            </div>
          </Link>

          {/* Desktop Links — centered */}
          <div className="hidden items-center gap-8 lg:flex absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="nav-theme group relative text-sm font-semibold tracking-wide text-[color:var(--nav-color,white)] transition-colors hover:text-[#00A8FF]"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="group relative overflow-hidden rounded-full border border-black px-6 py-2 text-sm font-bold text-black bg-white transition-all hover:bg-black hover:text-white">
              <span className="relative z-10">Partner With Us</span>
              <div className="absolute inset-0 -translate-x-full bg-black transition-transform duration-500 group-hover:translate-x-0" />
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="nav-theme relative z-50 rounded-lg p-1 text-[color:var(--nav-color,white)] transition-colors lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed right-0 top-0 z-50 h-screen w-full max-w-xs border-l border-white/10 bg-gradient-to-b from-[#050505] to-[#0a0a0a] p-8 shadow-2xl lg:hidden"
            >
              {/* Close Button Inside Sidebar */}
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex flex-col gap-4 pt-24">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <Link
                      href={link.href}
                      className="text-[10px] font-black uppercase tracking-[0.5em] text-white/50 hover:text-[#00A8FF] transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                <motion.button
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-6 w-full rounded-xl bg-[#00A8FF] py-3 text-sm font-bold text-black shadow-lg shadow-[#00A8FF]/20"
                >
                  Partner With Us
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
