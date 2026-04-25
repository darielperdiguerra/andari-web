import "@/app/globals.css";
import React from 'react';

export default function TermsPage() {
  const currentYear = new Date().getFullYear();

  return (
    <main className="max-w-4xl mx-auto px-8 py-24 reveal font-sans selection:bg-[#DA1E28] selection:text-white">
      <header className="mb-20 border-b border-andari-border pb-10">
        <h1 className="text-6xl font-bold tracking-tighter mb-6 text-foreground">
          Terms of <span className="text-andari-stone/40 italic">Service</span>
        </h1>
        <p className="text-andari-stone font-black uppercase text-[10px] tracking-[0.4em] flex items-center gap-3">
          Andari Technical Collective <span className="w-8 h-[1px] bg-andari-border" /> Shared Infrastructure v1.0
        </p>
      </header>

      <div className="space-y-16 text-[15px] leading-loose text-andari-stone max-w-2xl font-medium">
        <section className="relative">
          <div className="absolute -left-8 top-0 text-[10px] font-black text-andari-wood/30 rotate-90 origin-left">TEAM</div>
          <h2 className="text-foreground font-black uppercase tracking-[0.2em] text-xs mb-6">
            01 // Our Collective Agreement
          </h2>
          <p className="indent-8">
            At Andari, we operate as a collective of engineers and designers. By utilizing our tools, you are engaging with a framework built on the principles of technical transparency. We provide these nodes &quot;as-is,&quot; ensuring that the logic we ship is stable, resilient, and focused on your utility.
          </p>
        </section>

        <section className="relative">
          <div className="absolute -left-8 top-0 text-[10px] font-black text-andari-wood/30 rotate-90 origin-left">BUILD</div>
          <h2 className="text-foreground font-black uppercase tracking-[0.2em] text-xs mb-6">
            02 // Shared Responsibility
          </h2>
          <p>
            We build the architecture; you maintain the data. Our team prioritizes your sovereignty. Because we intentionally design our tools to keep data on your local hardware, <strong>our team has no access to your records.</strong> We cannot recover what we do not hold. You are responsible for your own encryption and backup protocols.
          </p>
        </section>

        <section className="relative">
          <div className="absolute -left-8 top-0 text-[10px] font-black text-andari-wood/30 rotate-90 origin-left">LIMIT</div>
          <h2 className="text-foreground font-black uppercase tracking-[0.2em] text-xs mb-6">
            03 // Liability & Support
          </h2>
          <p className="bg-andari-border/10 p-6 rounded-sm italic">
            While our team strives for zero-defect deployments, we are not liable for incidental or consequential damages arising from the use of our infrastructure. We stand by our builds, but the final operational risk remains with the end-user.
          </p>
        </section>

        <footer className="pt-12 border-t border-andari-border/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground">
              Andari Collective // {currentYear}
            </p>
            <p className="text-[9px] text-andari-stone/60 uppercase tracking-widest font-bold italic">
              Laguna, PH // Engineering Hub
            </p>
          </div>
          <a href="mailto:darielperdiguerra@gmail.com" className="text-[11px] font-black uppercase tracking-widest border border-andari-border px-6 py-3 hover:bg-foreground hover:text-white transition-all">
            Contact Team
          </a>
        </footer>
      </div>
    </main>
  );
}