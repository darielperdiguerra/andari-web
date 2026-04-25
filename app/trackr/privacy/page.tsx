import "@/app/globals.css";
import React from 'react';

export default function TrackrPrivacy() {
  const lastUpdated = "April 22, 2026";

  return (
    <main className="max-w-4xl mx-auto px-8 py-24 font-sans antialiased">
      {/* HEADER */}
      <div className="mb-16 border-b border-[#D1D1D6] pb-10">
        <h1 className="text-5xl font-black tracking-tighter uppercase text-[#1C1C1E]">
          Privacy <span className="text-[#DA1E28]">Policy</span>
        </h1>
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#8E8E93] mt-4 flex items-center gap-3">
          <span>Trackr</span> 
          <span className="w-1 h-1 bg-[#DA1E28] rounded-full" /> 
          <span>Last Updated: {lastUpdated}</span>
        </p>
      </div>

      <div className="space-y-16 text-[#252932] leading-relaxed">
        {/* 01 // IDENTITY */}
        <section>
          <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#DA1E28] mb-6">01 // Identity & Scope</h2>
          <p className="text-sm font-medium">
            Andari (&quot;we&quot;, &quot;us&quot;, or &quot;the Studio&quot;) operates **Trackr**, a minimalist financial tracker tool. This policy explains how we handle information collected through our mobile application. Our architectural philosophy is built on data sovereignty—ensuring your financial data remains under your control.
          </p>
        </section>

        {/* 02 // DATA INFRASTRUCTURE */}
        <section>
          <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#DA1E28] mb-6">02 // Infrastructure & Collection</h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#1C1C1E]">Identity Orchestration</h3>
              <p className="text-[13px] font-medium text-[#4A5568]">
                We utilize **Google Firebase Authentication** to secure your account. We collect your email address solely to verify your identity and manage secure access to your wallets.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#1C1C1E]">Cloud Synchronization</h3>
              <p className="text-[13px] font-medium text-[#4A5568]">
                To facilitate **Shared Wallets**, encrypted financial entries are synchronized via **Firebase Firestore**. This allows real-time updates across multiple devices. No bank account numbers or sensitive credentials are ever requested or stored.
              </p>
            </div>
          </div>
        </section>

        {/* 03 // SECURITY & DELETION */}
        <section id="deletion">
          <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#DA1E28] mb-6">03 // Security & Data Deletion</h2>
          <div className="space-y-6 text-sm font-medium">
            <p>
              All data is transmitted over secure SSL/TLS protocols. Data stored in our cloud infrastructure is tied to your unique UID (User ID) and is encrypted at rest. 
            </p>
            <div className="bg-[#F2F2F7] p-8 rounded-[20px] border border-[#D1D1D6]">
              <h3 className="text-[10px] font-black uppercase text-[#1C1C1E] mb-3">Request Data Deletion</h3>
              <p className="text-[12px] leading-relaxed text-[#4A5568] mb-4">
                In accordance with Google Play policies, you may request the deletion of your account and all associated data at any time. 
              </p>
              <p className="text-[12px] font-bold">
                To initiate a request, email <span className="text-[#DA1E28]">darielperdiguerra@gmail.com</span> with the subject &quot;DATA DELETION REQUEST&quot;. 
              </p>
              <p className="text-[11px] mt-2 text-[#8E8E93]">
                We will purge all Firebase records associated with your UID within 7 business days.
              </p>
            </div>
          </div>
        </section>

        {/* 04 // THIRD PARTY */}
        <section>
          <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#DA1E28] mb-6">04 // Third-Party Services</h2>
          <p className="text-sm font-medium">
            We do not sell, trade, or transfer your information to outside parties. Our infrastructure is powered exclusively by <strong>Google Cloud Platform (Firebase)</strong> for the sole purpose of app functionality.
          </p>
        </section>

        {/* 05 // COMPLIANCE & CONTACT */}
        <div className="grid md:grid-cols-2 gap-6 pt-12">
          <div className="border border-[#D1D1D6] p-10 rounded-[24px]">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-[#1C1C1E] mb-4">Regulatory Compliance</h2>
            <p className="text-[11px] font-bold text-[#8E8E93] leading-loose">
              Trackr complies with Google Play Developer Policies regarding financial data privacy. We do not collect high-risk financial data, government identifiers, or data from children under 13.
            </p>
          </div>

          <section className="bg-[#1C1C1E] p-10 rounded-[24px] text-white">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-[#DA1E28] mb-4">Legal Inquiry</h2>
            <p className="text-[11px] font-bold text-zinc-400 mb-2 uppercase">Developer Contact:</p>
            <p className="text-lg font-black tracking-tighter uppercase mb-6">Dariel Perdiguerra</p>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-[#DA1E28] uppercase tracking-[0.2em]">Email</p>
              <p className="text-[13px] font-black tracking-tight">darielperdiguerra@gmail.com</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}