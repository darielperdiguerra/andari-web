import React from 'react';

const Logo = () => (
  <div className="flex items-center gap-3">
    <svg width="20" height="20" viewBox="0 0 100 100" fill="none" className="translate-y-[0.5px]">
      <path
        d="M20 80 L50 20 L50 80 Q80 80 80 50 Q80 20 50 20"
        stroke="#1A1A1A"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="80" r="7" fill="#1A1A1A" stroke="#FBFBFB" strokeWidth="4" />
    </svg>
    <span className="font-bold text-[13px] tracking-[0.3em] uppercase text-[#1A1A1A]">ANDARI</span>
  </div>
);

export const PortfolioNavBar = () => {
  return (
    <nav className="border-b border-[#EDEDED] bg-[#FBFBFB]/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-8 py-6 flex justify-between items-center">
        <a href="/" className="transition-opacity hover:opacity-70">
          <Logo />
        </a>
        
        <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-[#A1A1A1] items-center">
          <a href="/trackr" className="hover:text-[#DA1E28] transition-colors">Trackr</a>
          <a href="/support" className="hover:text-[#1A1A1A] transition-colors">Support</a>
          <div className="h-4 w-px bg-[#EDEDED]" />
          <a 
            href="mailto:darielperdiguerra@gmail.com" 
            className="text-[#1A1A1A] hover:opacity-60 transition-all font-black uppercase tracking-[0.2em]"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};