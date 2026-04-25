export const Footer = () => {
  return (
    <footer className="py-20 border-t border-[#EDEDED] bg-[#FBFBFB]">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          
          {/* BRAND BLOCK */}
          <div className="space-y-4">
            <p className="text-[11px] text-[#A1A1A1] font-medium italic max-w-[200px] leading-relaxed">
              Architecting the essential through logic and intent.
            </p>
          </div>

          {/* LEGAL & COMPLIANCE NODES */}
          <div className="grid grid-cols-2 gap-16">
            {/* Trackr App Legal */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#DA1E28]">Trackr</h4>
              <div className="flex flex-col gap-2">
                <a href="/trackr/privacy" className="text-[10px] font-bold text-[#A1A1A1] hover:text-[#1A1A1A] transition-colors uppercase tracking-widest">Privacy Policy</a>
                <a href="/trackr/terms" className="text-[10px] font-bold text-[#A1A1A1] hover:text-[#1A1A1A] transition-colors uppercase tracking-widest">Terms of Service</a>
              </div>
            </div>

            {/* General Studio Contact */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#1A1A1A]">Contact</h4>
              <div className="flex flex-col gap-2">
                <a href="mailto:darielperdiguerra@gmail.com" className="text-[10px] font-bold text-[#A1A1A1] hover:text-[#1A1A1A] transition-colors uppercase tracking-widest">Inquiries</a>
                <a href="/support" className="text-[10px] font-bold text-[#A1A1A1] hover:text-[#1A1A1A] transition-colors uppercase tracking-widest">Technical Support</a>
              </div>
            </div>
          </div>
        </div>

        {/* COMPLIANCE SIGNATURE */}
        <div className="mt-20 pt-8 border-t border-[#EDEDED] flex justify-between items-center text-[9px] font-black uppercase tracking-[0.3em] text-[#D1D1D6]">
          <span>© 2026 Andari</span>
          <span className="hidden md:block">Universal Access // Global Build</span>
        </div>
      </div>
    </footer>
  );
};