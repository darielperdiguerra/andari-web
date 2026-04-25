'use client';
import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const PortfolioHero = () => {
  // Mouse tracking for the fluid background glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden pt-24 pb-24 md:pt-32 md:pb-40 bg-trackr-bg group/hero"
    >
      {/* DYNAMIC MOUSE GLOW */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover/hero:opacity-100 transition-opacity duration-500"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(218, 30, 40, 0.03),
              transparent 80%
            )
          `,
        }}
      />

      <div className="max-w-5xl px-8 mx-auto relative">
        <div className="space-y-16">
          
          {/* 1. BRAND & YEAR */}
          <div className="reveal flex items-center gap-4 text-[10px] font-black tracking-[0.5em] uppercase text-[#A1A1A1]">
            <span className="text-[#1A1A1A] hover:text-trackr-primary transition-colors cursor-default">Andari</span>
            <div className="h-[1px] w-8 bg-[#EDEDED]" />
            <span>2026</span>
          </div>

          {/* 2. INTERACTIVE TYPOGRAPHY */}
          <div className="space-y-4">
            <h1 className="reveal-delay-1 text-7xl md:text-9xl font-bold tracking-tighter leading-[0.85] text-[#1A1A1A]">
              Architecting <br />
              <span className="text-fluid-gradient hover:brightness-125 transition-all duration-500 cursor-default">
                the essential.
              </span>
            </h1>
          </div>

          {/* 3. CORE DISCIPLINES - Interactive Nodes */}
          <div className="reveal-delay-2 flex flex-wrap items-center gap-x-12 gap-y-6 pt-4">
            {[
              { label: 'Quality', color: 'var(--color-trackr-primary)' },
              { label: 'Automation', color: 'var(--color-trackr-success)' },
              { label: 'Design', color: '#0052FF' }
            ].map((item, index) => (
              <div key={index} className="group flex items-center gap-3 cursor-none">
                <div 
                  className="w-2 h-2 rounded-full transition-all duration-500 group-hover:scale-[2.5] group-hover:shadow-[0_0_20px_rgba(218,30,40,0.4)]" 
                  style={{ backgroundColor: item.color }} 
                />
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#1A1A1A] group-hover:translate-x-1 transition-transform duration-300">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* 4. CALL TO ACTION - Magnetic Effect */}
          <div className="reveal-delay-3 flex flex-wrap items-center gap-8 pt-8">
            <a 
              href="#builds" 
              className="relative group/btn overflow-hidden bg-[#1A1A1A] text-white px-10 py-5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 shadow-xl"
            >
              <span className="relative z-10">View Work</span>
              <div className="absolute inset-0 bg-trackr-primary translate-y-[101%] group-hover/btn:translate-y-0 transition-transform duration-500 ease-out" />
            </a>
            
            <a 
              href="mailto:darielperdiguerra@gmail.com" 
              className="group flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-[#A1A1A1] hover:text-[#1A1A1A] transition-colors"
            >
              Contact
              <span className="w-6 h-[1px] bg-[#EDEDED] group-hover:w-10 group-hover:bg-trackr-primary transition-all duration-500" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper for Framer Motion Template
import { useMotionTemplate } from 'framer-motion';