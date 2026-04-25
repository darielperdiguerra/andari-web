import React from 'react';

export const TrackrHero = () => {
  return (
    <section className="pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
      <div className="grid md:grid-cols-2 gap-24 items-center">
        <div className="space-y-12">
          <div className="space-y-4">
            <h1 className="text-8xl md:text-[120px] font-bold tracking-tighter leading-none text-[#1A1A1A]">
              Trackr.
            </h1>
            <p className="text-2xl md:text-3xl text-[#DA1E28] font-medium tracking-tight">
              Shared spending, simplified.
            </p>
          </div>
          
          <p className="text-lg text-[#666666] leading-relaxed max-w-sm font-medium">
            A private workspace for collective finances. Built to visualize spending cadence through a clean, architectural interface.
          </p>

          <div className="flex flex-wrap gap-6 pt-4">
            <a href="https://play.google.com" className="bg-[#1C1C1E] text-white px-10 py-5 rounded-2xl text-[11px] font-bold uppercase tracking-widest transition-all hover:bg-[#DA1E28]">
              Get for Android
            </a>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#A1A1A1] self-center">
              iOS Coming Soon
            </span>
          </div>
        </div>

        {/* CALENDAR VISUAL */}
        <div className="relative group">
          <div className="bg-white border border-[#EDEDED] rounded-[48px] p-12 shadow-[0_40px_100px_rgba(0,0,0,0.03)] transition-transform duration-1000 group-hover:scale-[1.02]">
            <div className="grid grid-cols-7 gap-4">
              {Array.from({ length: 28 }).map((_, i) => (
                <div key={i} className={`aspect-square rounded-xl transition-all duration-500 ${
                  i === 12 ? 'bg-[#DA1E28]' : 
                  i === 5 ? 'bg-[#1A1A1A]' :
                  i === 15 || i === 16 ? 'bg-[#DA1E28]/10' :
                  'bg-[#F5F5F7]'
                }`} />
              ))}
            </div>
            <div className="mt-12 pt-8 border-t border-[#EDEDED] flex justify-between items-baseline">
              <span className="text-[11px] font-bold text-[#A1A1A1] uppercase tracking-widest">Net Flow</span>
              <span className="text-2xl font-bold text-[#DA1E28] tracking-tight">+$1,240.00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};