import React from "react";
import { MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site-config";

export default function WhatsAppFloatingButton() {
  return (
    <a
      href={SITE_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with WebNest Legal Solutions"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/50 bg-[#112240] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(10,25,47,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:bg-[#1E3A8A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
