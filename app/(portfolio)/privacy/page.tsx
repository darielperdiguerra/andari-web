import "@/app/globals.css";
import React from 'react';

export default function PrivacyPage() {
  const lastUpdated = "April 26, 2026";

  return (
    <main className="max-w-4xl mx-auto px-8 py-24 reveal font-sans">
      {/* HEADER: WALNUT/LINEN THEME */}
      <header className="mb-16 border-b border-andari-border pb-8">
        <h1 className="text-5xl font-bold tracking-tighter mb-4 text-foreground">
          Privacy Policy
        </h1>
        <p className="text-andari-stone font-black uppercase text-[10px] tracking-[0.3em]">
          Andari Collective // Last Updated: {lastUpdated}
        </p>
      </header>

      <article className="space-y-12 text-[15px] leading-loose text-andari-stone max-w-2xl font-medium">
        {/* CORE PHILOSOPHY */}
        <section>
          <p>
            At Andari, we prioritize data sovereignty. Our digital environment and associated applications are architected to function without collecting, storing, or transmitting personal information to external servers. 
            <strong> All user data remains locally on your device.</strong>
          </p>
        </section>

        {/* DATA & PERMISSIONS */}
        <section className="space-y-4">
          <h2 className="text-foreground font-black uppercase tracking-[0.2em] text-xs">
            Data & Permissions
          </h2>
          <p>
            We may request local storage or notification access solely to provide offline utility features. We do not utilize third-party tracking cookies or analytical scripts that compromise user anonymity.
          </p>
        </section>

        {/* EXTERNAL NODES */}
        <section className="space-y-4">
          <h2 className="text-foreground font-black uppercase tracking-[0.2em] text-xs">
            Product Specifics
          </h2>
          <p>
            For privacy details regarding specific products under the Andari umbrella, please refer to their respective dedicated policies (e.g., <a href="/trackr/privacy" className="text-andari-wood border-b border-andari-wood/30 hover:border-andari-wood transition-colors">Trackr Privacy</a>).
          </p>
        </section>

        {/* CONTACT NODE */}
        <footer className="pt-8 border-t border-andari-border/50">
          <p className="text-[11px] font-black uppercase tracking-widest text-andari-stone mb-2">
            Inquiries
          </p>
          <a 
            href="mailto:darielperdiguerra@gmail.com" 
            className="text-foreground font-bold hover:text-andari-wood transition-colors"
          >
            darielperdiguerra@gmail.com
          </a>
        </footer>
      </article>
    </main>
  );
}