import React from 'react';

export const PortfolioApps = () => {
  return (
    <section id="builds" className="py-24 border-t border-[#EDEDED]">
      <div className="flex flex-col md:flex-row gap-20 items-center">
        
        {/* Left: Engineering Context */}
        <div className="flex-1 space-y-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-black tracking-[0.5em] uppercase text-[#DA1E28]">01</span>
              <div className="h-[1px] w-8 bg-[#EDEDED]" />
              <span className="text-[10px] font-bold text-[#A1A1A1] uppercase tracking-[0.3em]">Build</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter text-[#1A1A1A]">
              Trackr: <br />
              <span className="text-[#A1A1A1]">Shared Wallets</span>
            </h2>
            
            <p className="text-lg text-[#666666] leading-relaxed font-medium max-w-md">
              A minimalist study in collective finance. Architected to resolve coordination friction through absolute data sovereignty and local-first logic.
            </p>
          </div>

          {/* Technical Specifications */}
          <div className="grid grid-cols-2 gap-12 py-2">
            <div className="space-y-3">
              <p className="text-[10px] font-black text-[#1A1A1A] uppercase tracking-[0.2em]">Logic</p>
              <p className="text-[12px] text-[#A1A1A1] font-medium leading-relaxed">
                Real-time orchestration utilizing low-latency state synchronization.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[10px] font-black text-[#1A1A1A] uppercase tracking-[0.2em]">Privacy</p>
              <p className="text-[12px] text-[#A1A1A1] font-medium leading-relaxed">
                Zero-knowledge architecture ensuring data never leaves the hardware.
              </p>
            </div>
          </div>

          {/* The "Enter" Action */}
          <div className="pt-4">
            <a 
              href="/trackr" 
              className="group inline-flex items-center gap-8 text-[11px] font-black uppercase tracking-[0.3em] text-[#1A1A1A] transition-all"
            >
              Enter Product
              <span className="w-12 h-[1px] bg-[#EDEDED] group-hover:w-20 group-hover:bg-[#DA1E28] transition-all" />
            </a>
          </div>
        </div>

        {/* Right: Minimalist Interface View (Logo removed) */}
        <div className="flex-1 w-full">
          <div className="relative aspect-square bg-[#FBFBFB] rounded-[64px] border border-[#EDEDED] flex items-center justify-center overflow-hidden transition-all duration-700 hover:border-[#DA1E28]/30">
            
            {/* Subtle Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#1A1A1A_1px,transparent_1px),linear-gradient(to_bottom,#1A1A1A_1px,transparent_1px)] bg-[size:40px_40px]" />
            
            {/* Minimalist Abstract Preview */}
            <div className="relative space-y-8 w-full px-16">
              <div className="h-[2px] w-full bg-[#EDEDED] relative overflow-hidden">
                <div className="absolute inset-y-0 left-0 w-1/3 bg-[#DA1E28]" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="h-24 bg-[#F5F5F7] rounded-2xl" />
                <div className="h-24 bg-[#1A1A1A] rounded-2xl" />
                <div className="h-24 bg-[#F5F5F7] rounded-2xl" />
              </div>
              <div className="h-[2px] w-2/3 bg-[#EDEDED]" />
            </div>

            {/* Bottom Identifier */}
            <div className="absolute bottom-12 left-12 flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#DA1E28]" />
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#A1A1A1]">Secure Session</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};