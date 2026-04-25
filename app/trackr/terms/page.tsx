import "@/app/globals.css";
import React from 'react';

export default function TrackrTerms() {
  const currentYear = new Date().getFullYear();

  return (
    <main className="max-w-4xl mx-auto px-8 py-20 reveal font-sans">
      {/* HEADER: TRACKR PRODUCT THEME */}
      <div className="mb-12 border-b border-[#D1D1D6] pb-8">
        <h1 className="text-4xl font-black tracking-tighter uppercase text-[#1C1C1E]">
          Terms of <span className="text-[#DA1E28]">Service</span>
        </h1>
        <p className="text-[10px] font-black uppercase tracking-widest text-[#8E8E93] mt-2">
          Trackr Utility Node // Product Agreement // v1.0
        </p>
      </div>

      <div className="space-y-12 text-[#252932] leading-relaxed">
        {/* 1. ACCEPTANCE */}
        <section>
          <h2 className="text-sm font-black uppercase tracking-widest text-[#DA1E28] mb-4">01 // Acceptance of Terms</h2>
          <p className="text-sm font-medium">
            By downloading, installing, or accessing the **Trackr** application, you agree to be bound by these terms. Trackr is a product developed and maintained by the **Andari Technical Collective**.
          </p>
        </section>

        {/* 2. NO FINANCIAL ADVICE */}
        <section>
          <h2 className="text-sm font-black uppercase tracking-widest text-[#DA1E28] mb-4">02 // Purpose & Disclaimer</h2>
          <p className="text-sm font-medium">
            Trackr is provided strictly as a personal expense management utility. <strong>Trackr does not provide financial, investment, or tax advice.</strong> All calculations and visualizations are for organizational purposes only.
          </p>
        </section>

        {/* 3. LOCAL DATA RESPONSIBILITY */}
        <section className="bg-[#1C1C1E] p-8 rounded-[20px] text-white">
          <h2 className="text-xs font-black uppercase tracking-widest text-[#DA1E28] mb-4">03 // Data & Backup Responsibility</h2>
          <p className="text-sm text-zinc-300 mb-4">
            Trackr utilizes a **Local-First Architecture**. This means your financial data never leaves your device. Consequently:
          </p>
          <ul className="text-xs space-y-2 text-zinc-400 font-bold uppercase tracking-tight">
            <li>• Trackr/Andari cannot recover lost or deleted data.</li>
            <li>• Users are responsible for utilizing the &quot;Export&quot; feature for backups.</li>
            <li>• Data is permanently purged upon application uninstallation.</li>
          </ul>
        </section>

        {/* 4. MODIFICATIONS */}
        <section>
          <h2 className="text-sm font-black uppercase tracking-widest text-[#DA1E28] mb-4">04 // Service Modifications</h2>
          <p className="text-sm font-medium text-[#718096]">
            As a product of iterative development, we reserve the right to modify or discontinue features within Trackr to improve performance, security, or user experience. 
          </p>
        </section>

        {/* FOOTER */}
        <footer className="pt-8 border-t border-[#D1D1D6] flex justify-between items-end">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#8E8E93]">
              Trackr by Andari
            </p>
            <p className="text-[10px] text-[#8E8E93] mt-1">
              {currentYear} // All Rights Reserved
            </p>
          </div>
          <a href="/trackr/privacy" className="text-[10px] font-black uppercase tracking-widest text-[#DA1E28] hover:opacity-70 transition-opacity">
            View Privacy Policy →
          </a>
        </footer>
      </div>
    </main>
  );
}