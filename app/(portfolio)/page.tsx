import React from 'react';
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PortfolioApps } from "@/components/portfolio/PortfolioApps";

export default function Page() {
  return (
    <main className="max-w-6xl mx-auto px-8">
      {/* Portfolio Components (Greyscale/Minimal) */}
      <PortfolioHero />
      <PortfolioApps />
      
      {/* Any other collective sections like Values or Journal */}
    </main>
  );
}