"use client";

import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";

const MARQUEE_ITEMS = [
  { label: "Private Limited Company", href: "/private-limited-company/" },
  { label: "LLP Registration", href: "/llp-registration/" },
  { label: "One Person Company", href: "/one-person-company/" },
  { label: "Trademark Registration", href: "/trademark-registration/" },
  { label: "GST Registration", href: "/gst-registration/" },
  { label: "GST Return Filing", href: "/gst-return-filing/" },
  { label: "Income Tax Return", href: "/income-tax-return-filing-online/" },
  { label: "FSSAI Registration", href: "/fssai-registration/" },
  { label: "Startup India", href: "/startup-india-registration/" },
  { label: "MSME Udyam", href: "/msme-udyam-registration/" },
  { label: "Drafting & Filing", href: "/drafting-and-filing/" },
  { label: "ISO Certification", href: "/iso-certifications/" },
  { label: "Copyright", href: "/copyright/" },
  { label: "Create Your Website", href: "/create-your-website/" },
];

export default function ServiceMarqueeStrip() {
  return (
    <div
      aria-label="Quick service links"
      className="overflow-hidden border-b border-[#E2E8F0] bg-white py-3.5"
    >
      <div className="marquee-track flex w-max items-center gap-8 px-4 hover:[animation-play-state:paused]">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <Link
            key={`${item.href}-${idx}`}
            href={item.href}
            className="group inline-flex shrink-0 items-center gap-2 text-xs font-medium tracking-wide text-[#1E293B] transition-colors hover:text-[#1E3A8A] sm:text-[13px]"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#F8FAFC] text-[#1E3A8A] transition-colors group-hover:border-[#1E3A8A] group-hover:bg-[#1E3A8A] group-hover:text-white">
              <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
            </span>
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
