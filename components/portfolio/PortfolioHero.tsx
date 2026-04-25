import React from 'react';

export const PortfolioHero = () => {
  return (
    <section className="pt-24 pb-24 md:pt-32 md:pb-40">
      <div className="max-w-5xl">
        <div className="space-y-16">
          
          {/* 1. BRAND & YEAR */}
          <div className="flex items-center gap-4 text-[10px] font-black tracking-[0.5em] uppercase text-[#A1A1A1]">
            <span className="text-[#1A1A1A]">Andari</span>
            <div className="h-[1px] w-8 bg-[#EDEDED]" />
            <span>2026</span>
          </div>

          {/* 2. GRADIENT TYPOGRAPHY */}
          <div className="space-y-4">
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter leading-[0.85] text-[#1A1A1A]">
              Architecting <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1A1A1A] via-[#666666] to-[#EDEDED]">
                the essential.
              </span>
            </h1>
          </div>

          {/* 3. CORE DISCIPLINES (MINIMAL HUD) */}
          <div className="flex flex-wrap items-center gap-x-12 gap-y-6 pt-4">
            <div className="group flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#DA1E28] shadow-[0_0_8px_rgba(218,30,40,0.4)]" />
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#1A1A1A]">Quality</span>
            </div>
            <div className="group flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#27C93F] shadow-[0_0_8px_rgba(39,201,63,0.4)]" />
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#1A1A1A]">Automation</span>
            </div>
            <div className="group flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#0052FF] shadow-[0_0_8px_rgba(0,82,255,0.4)]" />
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#1A1A1A]">Design</span>
            </div>
          </div>

          {/* 4. CALL TO ACTION */}
          <div className="flex flex-wrap items-center gap-8 pt-8">
            <a 
              href="#builds" 
              className="bg-[#1A1A1A] text-white px-10 py-5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-black/10"
            >
              View Work
            </a>
            <a 
              href="mailto:darielperdiguerra@gmail.com" 
              className="group flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-[#A1A1A1] hover:text-[#1A1A1A] transition-colors"
            >
              Contact
              <span className="w-6 h-[1px] bg-[#EDEDED] group-hover:w-10 group-hover:bg-[#1A1A1A] transition-all" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};