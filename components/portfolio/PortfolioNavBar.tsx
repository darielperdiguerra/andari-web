"use client";

import React, { useState, useEffect } from "react";
import { getAppConfig, AppConfigResponse, AnnouncementItem } from "@/lib/announcements";

const Logo = () => (
  <div className="flex items-center gap-3">
    <svg width="20" height="20" viewBox="0 0 100 100" fill="none" className="translate-y-[0.5px]">
      <path
        d="M20 80 L50 20 L50 80 Q80 80 80 50 Q80 20 50 20"
        stroke="#1A1A1A"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="80" r="7" fill="#1A1A1A" stroke="#FBFBFB" strokeWidth="4" />
    </svg>
    <span className="font-bold text-[13px] tracking-[0.3em] uppercase text-[#1A1A1A]">ANDARI</span>
  </div>
);

export const PortfolioNavBar = () => {
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);

  useEffect(() => {
    async function loadConfig() {
      const config = await getAppConfig("andari-web");
      if (config?.announcements?.length) {
        setAnnouncements(config.announcements);
      }
    }
    loadConfig();
  }, []);

  const handleDismiss = (id: string) => {
    setDismissedIds((prev) => [...prev, id]);
  };

  const activeAnnouncements = announcements.filter(
    (item) => !dismissedIds.includes(item.id)
  );

  return (
    <header className="sticky top-0 z-50">
      {/* DYNAMIC ANNOUNCEMENT BANNERS */}
      {activeAnnouncements.map((item) => {
        const isWarning = item.type === "warning";
        const isCritical = item.type === "critical";

        return (
          <div
            key={item.id}
            className={`w-full py-2 px-8 text-[11px] border-b flex justify-between items-center transition-all ${
              isCritical
                ? "bg-[#DA1E28] text-white border-[#DA1E28]"
                : isWarning
                ? "bg-[#FFF8E6] text-[#1A1A1A] border-[#FFE2A3]"
                : "bg-[#1A1A1A] text-white border-[#1A1A1A]"
            }`}
          >
            <div className="max-w-6xl mx-auto w-full flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <span
                  className={`text-[8px] font-black uppercase tracking-[0.2em] px-1.5 py-0.5 rounded shrink-0 ${
                    isCritical
                      ? "bg-white text-[#DA1E28]"
                      : isWarning
                      ? "bg-[#1A1A1A] text-white"
                      : "bg-white/20 text-white"
                  }`}
                >
                  {item.type}
                </span>
                <p className="font-medium tracking-wide truncate">
                  <strong className="font-bold uppercase tracking-wider mr-1.5">
                    {item.title}:
                  </strong>
                  <span className="opacity-90">{item.message}</span>
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {item.actionUrl && (
                  <a
                    href={item.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[9px] font-black uppercase tracking-widest underline underline-offset-4 hover:opacity-80 transition-opacity"
                  >
                    Learn More →
                  </a>
                )}
                <button
                  onClick={() => handleDismiss(item.id)}
                  className="text-xs opacity-60 hover:opacity-100 font-bold px-1 cursor-pointer"
                  aria-label="Dismiss banner"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {/* MAIN NAVIGATION BAR */}
      <nav className="border-b border-[#EDEDED] bg-[#FBFBFB]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-8 py-6 flex justify-between items-center">
          <a href="/" className="transition-opacity hover:opacity-70">
            <Logo />
          </a>

          <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-[#A1A1A1] items-center">
            <a href="/trackr" className="hover:text-[#DA1E28] transition-colors">
              Trackr
            </a>
            <a href="/support" className="hover:text-[#1A1A1A] transition-colors">
              Support
            </a>
            <div className="h-4 w-px bg-[#EDEDED]" />
            <a
              href="mailto:darielperdiguerra@gmail.com"
              className="text-[#1A1A1A] hover:opacity-60 transition-all font-black uppercase tracking-[0.2em]"
            >
              Contact
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};