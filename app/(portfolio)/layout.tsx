import React from "react";
import { PortfolioNavBar } from "@/components/portfolio/PortfolioNavBar";

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="flex flex-col min-h-screen">
      {/* Portfolio-specific Navigation */}
      <PortfolioNavBar />
      
      {/* We use a standard max-width container here so all 
          portfolio pages (Home, Support, etc.) feel consistent.
      */}
      <div className="flex-grow">
        {children}
      </div>
    </section>
  );
}