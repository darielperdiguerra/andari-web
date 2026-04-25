import React from 'react';

const TrackrLogo = () => (
  <div className="flex flex-col">
    <span className="font-black text-sm tracking-tighter text-[#1C1C1E] uppercase italic leading-none">
      Trackr
    </span>
    <span className="text-[8px] font-black text-[#DA1E28] uppercase tracking-[0.15em] mt-0.5">
      Shared Wallets
    </span>
  </div>
);

export const TrackrNavBar = () => {
  return (
    <nav className="border-b border-[#D1D1D6] bg-white/80 backdrop-blur-md fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
        
        <div className="flex items-center gap-5">
          <a href="/" className="text-[9px] font-black text-[#8E8E93] hover:text-[#1C1C1E] transition-colors uppercase tracking-[0.2em]">
            Andari
          </a>
          <div className="h-4 w-px bg-[#D1D1D6]" />
          <a href="/trackr" className="hover:opacity-80 transition-opacity">
            <TrackrLogo />
          </a>
        </div>
        
        <div className="flex items-center gap-8 text-[10px] font-black uppercase tracking-widest text-[#252932]">
          <a href="/trackr/discover" className="hover:text-[#DA1E28] transition-colors">Discover</a>
          <a href="/trackr/download" className="hover:text-[#DA1E28] transition-colors">Download</a>
          
          <div className="bg-[#1C1C1E] text-[#F9FAFB] px-6 py-2.5 rounded-2xl text-[9px] font-black tracking-[0.1em] opacity-40 cursor-not-allowed">
            Portal
          </div>
        </div>
      </div>
    </nav>
  );
};