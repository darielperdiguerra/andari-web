"use client";

import { useState } from "react";

export const Footer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("feedback");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const baseUrl = process.env.NEXT_PUBLIC_SUPPORT_API_URL || "https://andari-support-service.onrender.com";

    try {
      const res = await fetch(`${baseUrl}/api/v1/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          message,
          category,
          sourceApp: "Andari Web",
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.detail || "Failed to submit feedback.");
      }

      setStatus("success");
      setEmail("");
      setMessage("");
      setTimeout(() => {
        setIsOpen(false);
        setStatus("idle");
      }, 2000);
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <footer className="py-20 border-t border-[#EDEDED] bg-[#FBFBFB]">
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            
            {/* BRAND BLOCK */}
            <div className="space-y-4">
              <p className="text-[11px] text-[#A1A1A1] font-medium italic max-w-[200px] leading-relaxed">
                Architecting the essential through logic and intent.
              </p>
            </div>

            {/* LEGAL, PLATFORM & COMPLIANCE NODES */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-16">
              {/* Trackr App Legal */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#DA1E28]">Trackr</h4>
                <div className="flex flex-col gap-2">
                  <a href="/trackr/privacy" className="text-[10px] font-bold text-[#A1A1A1] hover:text-[#1A1A1A] transition-colors uppercase tracking-widest">Privacy Policy</a>
                  <a href="/trackr/terms" className="text-[10px] font-bold text-[#A1A1A1] hover:text-[#1A1A1A] transition-colors uppercase tracking-widest">Terms of Service</a>
                </div>
              </div>

              {/* IoT Alert Platform */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#1A1A1A]">Telemetry</h4>
                <div className="flex flex-col gap-2">
                  <a href="/iotalerts" className="text-[10px] font-bold text-[#A1A1A1] hover:text-[#1A1A1A] transition-colors uppercase tracking-widest flex items-center gap-1.5">
                    IoT Alerts
                  </a>
                  <a 
                    href="https://andari-iotalert.onrender.com/swagger/index.html" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[9px] font-mono text-[#0070F3] hover:underline uppercase tracking-wider"
                  >
                    API Spec ↗
                  </a>
                </div>
              </div>

              {/* General Studio Contact */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#1A1A1A]">Contact</h4>
                <div className="flex flex-col gap-2">
                  <a href="mailto:darielperdiguerra@gmail.com" className="text-[10px] font-bold text-[#A1A1A1] hover:text-[#1A1A1A] transition-colors uppercase tracking-widest">Inquiries</a>
                  <a href="/support" className="text-[10px] font-bold text-[#A1A1A1] hover:text-[#1A1A1A] transition-colors uppercase tracking-widest">Technical Support</a>
                  
                  {/* ALWAYS VISIBLE FEEDBACK BUTTON */}
                  <button 
                    onClick={() => setIsOpen(true)}
                    className="text-left text-[10px] font-bold text-[#DA1E28] hover:text-[#1A1A1A] transition-colors uppercase tracking-widest cursor-pointer"
                  >
                    Send Feedback
                  </button>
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

      {/* POPOUT MODAL */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white border border-[#EDEDED] rounded-xl shadow-2xl max-w-md w-full p-6 space-y-6 animate-in fade-in zoom-in duration-150">
            
            <div className="flex justify-between items-center border-b border-[#EDEDED] pb-4">
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#1A1A1A]">Send Feedback</h3>
                <p className="text-[11px] text-[#A1A1A1] mt-0.5">Help us optimize the platform.</p>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="text-xs text-[#A1A1A1] hover:text-[#1A1A1A] font-bold px-2 py-1"
              >
                ✕
              </button>
            </div>

            {status === "success" ? (
              <div className="py-8 text-center space-y-2">
                <p className="text-xs font-black uppercase tracking-widest text-[#1A1A1A]">Feedback Transmitted</p>
                <p className="text-[11px] text-[#A1A1A1]">Thank you for your submission.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {status === "error" && (
                  <p className="text-[10px] text-[#DA1E28] font-medium">{errorMessage}</p>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@domain.com"
                    className="w-full px-3 py-2 text-xs border border-[#EDEDED] rounded-md focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]">Category</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#EDEDED] rounded-md focus:outline-none focus:border-[#1A1A1A] bg-white"
                  >
                    <option value="feedback">General Feedback</option>
                    <option value="bug">Bug Report</option>
                    <option value="feature">Feature Request</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]">Message</label>
                  <textarea 
                    required 
                    minLength={10}
                    maxLength={1000}
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Provide detailed feedback or steps to reproduce an issue..."
                    className="w-full px-3 py-2 text-xs border border-[#EDEDED] rounded-md focus:outline-none focus:border-[#1A1A1A] resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    type="button" 
                    onClick={() => setIsOpen(false)}
                    className="w-1/2 py-2.5 text-[10px] font-bold uppercase tracking-widest text-[#A1A1A1] border border-[#EDEDED] rounded-md hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={status === "loading"}
                    className="w-1/2 py-2.5 text-[10px] font-bold uppercase tracking-widest text-white bg-[#1A1A1A] rounded-md hover:bg-[#333333] transition-colors disabled:opacity-50"
                  >
                    {status === "loading" ? "Sending..." : "Submit"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};