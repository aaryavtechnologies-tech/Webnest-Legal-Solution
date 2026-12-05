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
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#C6A477]/50 bg-[#24252B] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(36,37,43,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6A477] hover:bg-[#722F43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477] focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
