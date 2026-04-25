import "@/app/globals.css";
import React from 'react';

export default function TrackrPrivacy() {
  const lastUpdated = "April 26, 2026";

  return (
    <main className="max-w-4xl mx-auto px-8 py-20 reveal font-sans">
      {/* HEADER */}
      <div className="mb-12 border-b border-[#D1D1D6] pb-8">
        <h1 className="text-4xl font-black tracking-tighter uppercase text-[#1C1C1E]">
          Privacy <span className="text-[#DA1E28]">Policy</span>
        </h1>
        <p className="text-[10px] font-black uppercase tracking-widest text-[#8E8E93] mt-2">
          Trackr Utility // Andari Node // Last Updated: {lastUpdated}
        </p>
      </div>

      <div className="space-y-12 text-[#252932] leading-relaxed font-medium">
        {/* 1. INTRODUCTION */}
        <section>
          <h2 className="text-sm font-black uppercase tracking-widest text-[#DA1E28] mb-4">01 // Introduction</h2>
          <p className="text-sm leading-relaxed">
            Andari (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains our practices regarding information collected through our mobile application, **Trackr**. We provide a &quot;Privacy-First&quot; experience, ensuring your personal and financial data remains under your total control.
          </p>
        </section>

        {/* 2. COLLECTION */}
        <section>
          <h2 className="text-sm font-black uppercase tracking-widest text-[#DA1E28] mb-4">02 // Information Collection & Use</h2>
          <div className="space-y-4 text-sm">
            <p>
              <strong className="text-[#1C1C1E]">Authentication Data:</strong> To facilitate secure access, Trackr utilizes **Google Firebase Authentication**. When you sign in, we collect your email address and basic profile information. This data is managed by Firebase strictly for identity verification and account security.
            </p>
            <p>
              <strong className="text-[#1C1C1E]">Local-Only Financial Data:</strong> Trackr is architected to function without transmitting your financial records to external servers. All budgets, entries, and categories are stored locally on your device. We have no access to this data.
            </p>
            <p>
              <strong className="text-[#1C1C1E]">No Sensitive Credentials:</strong> We do not request or store your bank account details, login credentials, or any third-party financial identifiers.
            </p>
          </div>
        </section>

        {/* 3. STORAGE & DELETION */}
        <section>
          <h2 className="text-sm font-black uppercase tracking-widest text-[#DA1E28] mb-4">03 // Data Storage & Security</h2>
          <p className="text-sm leading-relaxed">
            Your financial data is stored exclusively on your device and is protected by your device&apos;s built-in security measures. 
            <strong> User Ownership:</strong> You are the sole owner of your data. <strong>Uninstalling the application will permanently delete all financial records stored within it.</strong> Because we do not use cloud storage for your financial entries, data recovery is not possible once the app is removed.
          </p>
        </section>

        {/* 4. PERMISSIONS */}
        <section>
          <h2 className="text-sm font-black uppercase tracking-widest text-[#DA1E28] mb-4">04 // Permissions</h2>
          <p className="text-sm">
            Trackr may request **Notification** access to provide user-defined alerts, reminders, or budget updates. We do not request access to your camera, microphone, or external storage.
          </p>
        </section>

        {/* 5. COMPLIANCE & CONTACT */}
        <div className="grid md:grid-cols-2 gap-8 pt-8">
          <section className="bg-[#F2F2F7] p-8 rounded-[20px]">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-[#1C1C1E] mb-3">Compliance Node</h2>
            <p className="text-[11px] font-bold text-[#718096]">
              Our services do not address anyone under 13. We do not knowingly collect personal data from children.
            </p>
          </section>

          <section className="bg-[#1C1C1E] p-8 rounded-[20px] text-white">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-[#DA1E28] mb-3">Contact Us</h2>
            <p className="text-[11px] font-bold text-zinc-400 mb-1">Inquiries regarding Trackr:</p>
            <p className="text-[13px] font-black uppercase tracking-tighter">darielperdiguerra@gmail.com</p>
          </section>
        </div>
      </div>
    </main>
  );
}