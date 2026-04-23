'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const SOCIAL_ICONS = {
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
    </svg>
  ),
  Twitter: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2 69.44 69.44 0 0 1 15 0 2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2 69.44 69.44 0 0 1-15 0 2 2 0 0 1-2-2z"/><path d="m9.99 15 5-3-5-3z"/>
    </svg>
  )
};

export default function Footer() {
  return (
    <footer id="footer" className="relative z-50 w-full bg-[#0a0a0a] text-white pt-24 pb-12 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-8">
        
        {/* Top Section: Brand & Tagline */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start mb-20">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-8 group">
              {/* Blue Circle Logo */}
              <Image 
                src="/wx_logos/wx.png" 
                alt="WictroniX Icon" 
                width={40} 
                height={40} 
                className="h-10 w-auto object-contain"
              />
              {/* Vertical Separator */}
              <div className="h-6 w-[1px] bg-white/20 mx-1" />
              {/* Inverted Text Part from SVG */}
              <div className="relative overflow-hidden h-10 w-40">
                <Image 
                  src="/wx_logos/main_logo.svg" 
                  alt="WictroniX Text" 
                  width={180} 
                  height={45} 
                  className="absolute left-[-40px] h-10 w-auto max-w-none brightness-0 invert"
                />
              </div>
            </Link>
            <div className="relative pl-6 border-l-2 border-cyan-500/30 py-1 mb-8">
              <p className="text-sm md:text-lg font-medium leading-tight text-white/60 max-w-xl font-sans">
                The <span className="text-white">execution layer</span> between your ideas <br />
                and growth for <span className="text-cyan-500">real-world outcomes.</span>
              </p>
            </div>
          </div>
          
          <div className="flex md:justify-end gap-6">
            {[
              { icon: SOCIAL_ICONS.LinkedIn, label: 'LinkedIn', href: '#' },
              { icon: SOCIAL_ICONS.Twitter, label: 'X/Twitter', href: '#' },
              { icon: SOCIAL_ICONS.Instagram, label: 'Instagram', href: '#' },
              { icon: SOCIAL_ICONS.YouTube, label: 'YouTube', href: '#' }
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                whileHover={{ y: -4, color: '#06b6d4' }}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 transition-colors p-3"
                aria-label={social.label}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Separator */}
        <div className="w-full h-[1px] bg-white/5 mb-20" />

        {/* Link Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          {/* Company */}
          <FooterColumn 
            title="Company" 
            links={['About', 'Leadership', 'Insights', 'Careers']} 
          />
          {/* Services */}
          <FooterColumn 
            title="Services" 
            links={['Technology', 'Marketing', 'Consulting']} 
          />
          {/* Work */}
          <FooterColumn 
            title="Work" 
            links={['Portfolio', 'Case Studies', 'Testimonials']} 
          />
          {/* Connect */}
          <FooterColumn 
            title="Connect" 
            links={['Contact', 'Partner With Us', 'Request Audit', 'Resources']} 
          />
        </div>

        {/* Bottom Section: Legal & Info */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-8">
          <div className="space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">
              © 2025 WictroniX. All rights reserved.
            </p>
            <p className="text-[10px] text-white/20 uppercase tracking-widest max-w-sm">
              CIN: U74999DL2025PTC123456 | Registered: Plot 42, Innovation Hub, Cyber City, Gurgaon, Haryana, India
            </p>
          </div>
          
          <div className="flex gap-8 items-center">
            <Link href="/privacy" className="text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-cyan-500 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-cyan-500 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string, links: string[] }) {
  return (
    <div className="flex flex-col gap-6">
      <h4 className="text-xs font-black uppercase tracking-[0.3em] text-cyan-500/80 font-display">
        {title}
      </h4>
      <ul className="flex flex-col gap-4">
        {links.map((link, i) => (
          <li key={i}>
            <Link 
              href={`/${link.toLowerCase().replace(/ /g, '-')}`}
              className="text-sm font-medium text-white/40 hover:text-white transition-colors flex items-center group gap-2"
            >
              {link}
              <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
