import React from "react";
import { TrackrNavBar } from "@/components/trackr/TrackrNavBar";

export default function TrackrLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-[#F7F8FA] min-h-screen flex flex-col">
      {/* 1. We only add the Trackr-specific Navbar here.
          2. The <html>, <body>, and Universal Footer are already 
             handled by the Root Layout.
      */}
      <TrackrNavBar />
      
      <main className="flex-grow pt-20">
        {children}
      </main>
      
      {/* The Universal Footer will automatically appear below 
          this section because it's in the root layout. 
      */}
    </section>
  );
}