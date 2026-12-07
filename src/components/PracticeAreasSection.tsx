"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Calculator,
  FileCheck2,
  FileText,
  Globe,
  Landmark,
  Receipt,
  Scale,
  ShieldCheck,
  Sparkles,
  Award,
  Briefcase,
  Utensils,
  RefreshCw,
  ClipboardList,
  Store,
  Rocket,
  BadgeCheck,
  FileSpreadsheet,
  Gavel,
  Copyright,
  Stamp,
  AlertTriangle,
} from "lucide-react";
import { SERVICE_CATEGORIES, SERVICES } from "@/data/services";
import { SectionReveal } from "@/components/MotionPrimitives";

type FilterKey =
  | "all"
  | "start-business"
  | "filing-drafting"
  | "tax-compliance"
  | "trademark-ip"
  | "create-your-website";

const FILTER_TABS: { key: FilterKey; label: string; count?: number }[] = [
  { key: "all", label: "All Practice Areas", count: 22 },
  { key: "start-business", label: "Start Business", count: 6 },
  { key: "filing-drafting", label: "Filing & Drafting", count: 6 },
  { key: "tax-compliance", label: "Tax & Compliance", count: 4 },
  { key: "trademark-ip", label: "Trademark & IP", count: 5 },
  { key: "create-your-website", label: "Create Your Website", count: 1 },
];

const SERVICE_PRICE_MAP: Record<string, string> = Object.fromEntries(
  SERVICES.map((s) => [`/${s.slug}/`, s.startingPrice])
);

const SERVICE_ICON_MAP: Record<
  string,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  "/private-limited-company/": Building2,
  "/llp-registration/": Briefcase,
  "/one-person-company/": Landmark,
  "/import-export-code/": Globe,
  "/iso-certifications/": Award,
  "/section-8-company/": Scale,
  "/fssai-registration/": Utensils,
  "/fssai-renewal/": RefreshCw,
  "/fssai-annual-return-filing/": ClipboardList,
  "/trade-license/": Store,
  "/startup-india-registration/": Rocket,
  "/msme-udyam-registration/": BadgeCheck,
  "/gst-registration/": Receipt,
  "/gst-return-filing/": FileSpreadsheet,
  "/drafting-and-filing/": FileText,
  "/income-tax-return-filing-online/": Calculator,
  "/trademark-registration/": Stamp,
  "/trademark-objection/": AlertTriangle,
  "/trademark-opposition/": ShieldCheck,
  "/trademark-hearing/": Gavel,
  "/copyright/": Copyright,
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PracticeAreasSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const prefersReduced = useReducedMotion();
  const [catStart, catFiling, catTax, catTrademark] = SERVICE_CATEGORIES;

  const showBlock = (key: Exclude<FilterKey, "all">) =>
    activeFilter === "all" || activeFilter === key;

  return (
    <section id="our-services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Top Split Editorial Typography Header (No image beside text) */}
        <SectionReveal>
          <div className="grid grid-cols-1 items-end gap-6 border-b border-[#E2E8F0] pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#D4AF37]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1E3A8A]">
                  Practice Areas &amp; Services
                </span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.12] text-[#112240] sm:text-4xl lg:text-[44px]">
                Structured Legal &amp; Compliance Assistance Across Every Stage.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-sm leading-relaxed text-[#64748B] sm:text-[15px]">
                Explore our full directory of business registrations, licenses, tax
                filings, intellectual property protection, and website setup. Select any
                service to view eligibility, document checklists, and transparent fees.
              </p>
            </div>
          </div>

          {/* Interactive Practice Area Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter practice areas"
            className="mt-8 flex flex-wrap items-center gap-2.5 border-b border-[#F1F5F9] pb-6"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] sm:text-[13px] ${
                    selected
                      ? "bg-[#1E3A8A] text-white shadow-sm"
                      : "border border-[#E2E8F0] bg-[#F8FAFC]/70 text-[#112240] hover:border-[#D4AF37] hover:bg-[#F8FAFC]"
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span
                      className={`text-[11px] tabular-nums ${
                        selected ? "text-[#E5C76B]" : "text-[#64748B]"
                      }`}
                    >
                      {String(tab.count).padStart(2, "0")}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </SectionReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="mt-14 space-y-16"
          >
            {/* 01. START BUSINESS â€” FULL-WIDTH ARCHITECTURAL 3-COLUMN SERVICE GRID */}
            {showBlock("start-business") && (
              <div className="border-b border-[#E2E8F0] pb-16">
                <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-4xl font-bold text-[#D4AF37]">
                        01
                      </span>
                      <div>
                        <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#1E3A8A]">
                          Entity Incorporation
                        </span>
                        <h3 className="font-serif text-2xl font-bold tracking-tight text-[#112240] sm:text-3xl">
                          {catStart.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div className="lg:col-span-6">
                    <p className="text-[15px] leading-relaxed text-[#64748B]">
                      {catStart.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {catStart.services.map((svc, index) => {
                    const SvcIcon = SERVICE_ICON_MAP[svc.href] || Building2;
                    const price = SERVICE_PRICE_MAP[svc.href];
                    return (
                      <Link
                        key={svc.href}
                        href={svc.href}
                        className="group flex flex-col justify-between border border-[#E2E8F0] bg-[#F8FAFC]/45 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:bg-white hover:shadow-[0_14px_30px_rgba(10,25,47,0.06)]"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#E2E8F0] bg-white text-[#1E3A8A] transition-colors duration-200 group-hover:border-[#1E3A8A] group-hover:bg-[#1E3A8A] group-hover:text-white">
                            <SvcIcon className="h-4.5 w-4.5" strokeWidth={1.6} />
                          </div>
                          <span className="font-serif text-sm font-semibold text-[#D4AF37]">
                            01.{index + 1}
                          </span>
                        </div>

                        <div className="mt-6">
                          <h4 className="font-serif text-lg font-bold text-[#112240] transition-colors group-hover:text-[#1E3A8A]">
                            {svc.label}
                          </h4>
                          <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0]/80 pt-3.5 text-xs">
                            <span className="font-semibold text-[#64748B] tabular-nums">
                              {price ? `Starting ${price}` : "Consultancy"}
                            </span>
                            <span className="inline-flex items-center gap-1 font-semibold text-[#1E3A8A]">
                              <span>View Details</span>
                              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 02. FILING & DRAFTING + 03. TAX & COMPLIANCE â€” ARCHITECTURAL DUAL LEDGER (NO SIDE IMAGE CLUTTER) */}
            {(showBlock("filing-drafting") || showBlock("tax-compliance")) && (
              <div
                className={`grid grid-cols-1 gap-10 border-b border-[#E2E8F0] pb-16 ${
                  showBlock("filing-drafting") && showBlock("tax-compliance")
                    ? "lg:grid-cols-12"
                    : ""
                }`}
              >
                {/* 02. FILING & DRAFTING */}
                {showBlock("filing-drafting") && (
                  <div
                    className={
                      showBlock("tax-compliance") ? "lg:col-span-7" : ""
                    }
                  >
                    <div className="h-full border border-[#E2E8F0] bg-white p-7 sm:p-9">
                      <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-6">
                        <div className="flex items-center gap-3.5">
                          <span className="font-serif text-4xl font-bold text-[#D4AF37]">
                            02
                          </span>
                          <div>
                            <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#1E3A8A]">
                              Licenses &amp; Registrations
                            </span>
                            <h3 className="font-serif text-2xl font-bold tracking-tight text-[#112240]">
                              {catFiling.title}
                            </h3>
                          </div>
                        </div>
                        <FileCheck2
                          className="h-5 w-5 shrink-0 text-[#1E3A8A]"
                          strokeWidth={1.6}
                        />
                      </div>

                      <p className="mt-4 text-[14.5px] leading-relaxed text-[#64748B]">
                        {catFiling.shortDescription}
                      </p>

                      <ul className="mt-6 divide-y divide-[#F1F5F9] border-t border-[#E2E8F0]">
                        {catFiling.services.map((svc) => {
                          const SvcIcon = SERVICE_ICON_MAP[svc.href] || FileCheck2;
                          const price = SERVICE_PRICE_MAP[svc.href];
                          return (
                            <li key={svc.href}>
                              <Link
                                href={svc.href}
                                className="group flex items-center justify-between gap-3 py-4 text-sm font-semibold text-[#112240] transition-colors hover:text-[#1E3A8A]"
                              >
                                <span className="flex min-w-0 items-center gap-3">
                                  <SvcIcon
                                    className="h-4 w-4 shrink-0 text-[#D4AF37] transition-colors group-hover:text-[#1E3A8A]"
                                    strokeWidth={1.7}
                                  />
                                  <span className="truncate">{svc.label}</span>
                                </span>
                                <span className="flex shrink-0 items-center gap-3">
                                  {price && (
                                    <span className="rounded-sm bg-[#F8FAFC] px-2.5 py-0.5 text-[11.5px] font-medium text-[#1E293B] tabular-nums">
                                      {price}
                                    </span>
                                  )}
                                  <ArrowRight className="h-4 w-4 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#1E3A8A]" />
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                )}

                {/* 03. TAX & COMPLIANCE */}
                {showBlock("tax-compliance") && (
                  <div
                    className={
                      showBlock("filing-drafting") ? "lg:col-span-5" : ""
                    }
                  >
                    <div className="flex h-full flex-col justify-between border border-[#E2E8F0] bg-[#F8FAFC] p-7 sm:p-9">
                      <div>
                        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-6">
                          <div className="flex items-center gap-3.5">
                            <span className="font-serif text-4xl font-bold text-[#D4AF37]">
                              03
                            </span>
                            <div>
                              <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#1E3A8A]">
                                Taxation &amp; Legal Drafting
                              </span>
                              <h3 className="font-serif text-2xl font-bold tracking-tight text-[#112240]">
                                {catTax.title}
                              </h3>
                            </div>
                          </div>
                          <Calculator
                            className="h-5 w-5 shrink-0 text-[#1E3A8A]"
                            strokeWidth={1.6}
                          />
                        </div>

                        <p className="mt-4 text-[14.5px] leading-relaxed text-[#64748B]">
                          {catTax.shortDescription}
                        </p>

                        <ul className="mt-6 space-y-3">
                          {catTax.services.map((svc) => {
                            const SvcIcon = SERVICE_ICON_MAP[svc.href] || Calculator;
                            const price = SERVICE_PRICE_MAP[svc.href];
                            return (
                              <li key={svc.href}>
                                <Link
                                  href={svc.href}
                                  className="group flex items-center justify-between gap-3 border border-[#E2E8F0] bg-white px-4 py-3.5 text-sm font-semibold text-[#112240] transition-all duration-200 hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
                                >
                                  <span className="flex items-center gap-3">
                                    <SvcIcon
                                      className="h-4 w-4 text-[#D4AF37] transition-colors group-hover:text-[#1E3A8A]"
                                      strokeWidth={1.7}
                                    />
                                    <span>{svc.label}</span>
                                  </span>
                                  <span className="flex items-center gap-2.5">
                                    {price && (
                                      <span className="text-[11.5px] font-medium text-[#64748B] tabular-nums">
                                        {price}
                                      </span>
                                    )}
                                    <ArrowRight className="h-3.5 w-3.5 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#1E3A8A]" />
                                  </span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <div className="mt-7 border-t border-[#E2E8F0] pt-5">
                        <Link
                          href={catTax.anchorSlug}
                          className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3A8A]"
                        >
                          <span>Start Tax &amp; Compliance Consultation</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 04. TRADEMARK & IP â€” ATMOSPHERIC FULL-BLEED CHARCOAL LUXURY SHOWCASE */}
            {showBlock("trademark-ip") && (
              <div className="relative overflow-hidden border border-[#D4AF37]/35 bg-[#112240] p-7 text-white sm:p-10 lg:p-14">
                {/* Subtle atmospheric background texture (not side-by-side) */}
                <div className="pointer-events-none absolute inset-0 opacity-20">
                  <Image
                    src="/images/webnest-photo-02.jpg"
                    alt=""
                    fill
                    sizes="1240px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-[#112240]/80" />
                </div>

                <div className="relative z-10">
                  <div className="grid grid-cols-1 items-end gap-6 border-b border-[#D4AF37]/30 pb-8 lg:grid-cols-12">
                    <div className="lg:col-span-6">
                      <div className="flex items-center gap-3.5">
                        <span className="font-serif text-4xl font-bold text-[#D4AF37]">
                          04
                        </span>
                        <div>
                          <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#E5C76B]">
                            Brand &amp; Creative Protection
                          </span>
                          <h3 className="font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl">
                            {catTrademark.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                    <div className="lg:col-span-6">
                      <p className="text-[15px] leading-relaxed text-[#8892B0]">
                        {catTrademark.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {catTrademark.services.map((svc) => {
                      const SvcIcon = SERVICE_ICON_MAP[svc.href] || ShieldCheck;
                      const price = SERVICE_PRICE_MAP[svc.href];
                      return (
                        <Link
                          key={svc.href}
                          href={svc.href}
                          className="group flex flex-col justify-between border border-white/14 bg-[#0A192F]/88 p-5 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:bg-[#0A192F]"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <SvcIcon
                              className="h-5 w-5 text-[#D4AF37] transition-transform duration-200 group-hover:scale-110"
                              strokeWidth={1.6}
                            />
                            {price && (
                              <span className="text-xs font-medium text-[#E5C76B] tabular-nums">
                                From {price}
                              </span>
                            )}
                          </div>
                          <div className="mt-5 flex items-center justify-between gap-2">
                            <span className="font-serif text-lg font-semibold text-white transition-colors group-hover:text-[#E5C76B]">
                              {svc.label}
                            </span>
                            <ArrowRight className="h-4 w-4 shrink-0 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-1" />
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 05. CREATE YOUR WEBSITE â€” FULL-WIDTH ATMOSPHERIC BANNER + CURATED IMAGE GALLERY */}
            {showBlock("create-your-website") && (
              <div className="space-y-8">
                <div className="relative overflow-hidden border border-[#E2E8F0] bg-[#112240] p-8 text-white sm:p-12">
                  <div className="pointer-events-none absolute inset-0 opacity-30">
                    <Image
                      src="/images/webnest-photo-06.jpg"
                      alt=""
                      fill
                      sizes="1240px"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-[#112240]/78" />
                  </div>

                  <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>05 â€¢ Digital Brand Presence</span>
                      </div>
                      <h3 className="mt-3 font-serif text-2xl font-bold text-white sm:text-4xl">
                        Create Your Website With WebNest Legal Solutions
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#8892B0] sm:text-base">
                        Launch an authoritative, mobile-responsive, SEO-structured
                        corporate website alongside your company incorporation, GST
                        setup, and trademark protection.
                      </p>
                    </div>

                    <div className="shrink-0">
                      <Link
                        href="/create-your-website/"
                        className="group inline-flex items-center gap-2.5 rounded-sm bg-[#1E3A8A] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#172554]"
                      >
                        <span>Explore Website Creation</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Curated 3-Card Visual Practice Showcase (Image Cards with Bottom Overlay Labels â€” NOT side-by-side text) */}
                {activeFilter === "all" && (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div className="group relative aspect-[4/3] overflow-hidden border border-[#E2E8F0] bg-[#112240]">
                      <Image
                        src="/images/webnest-photo-01.jpg"
                        alt="Business incorporation and family enterprise consultation"
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-[#0A192F]/82 px-5 py-4 text-white backdrop-blur-[2px]">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                          Incorporation &amp; Structuring
                        </p>
                        <p className="mt-0.5 font-serif text-base font-semibold">
                          Pvt Ltd, LLP, OPC &amp; Section 8
                        </p>
                      </div>
                    </div>

                    <div className="group relative aspect-[4/3] overflow-hidden border border-[#E2E8F0] bg-[#112240]">
                      <Image
                        src="/images/webnest-photo-07.jpg"
                        alt="Corporate advisory team reviewing compliance filings"
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-[#0A192F]/82 px-5 py-4 text-white backdrop-blur-[2px]">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                          Licensing &amp; Regulatory
                        </p>
                        <p className="mt-0.5 font-serif text-base font-semibold">
                          FSSAI, Trade License, Startup India &amp; Udyam
                        </p>
                      </div>
                    </div>

                    <div className="group relative aspect-[4/3] overflow-hidden border border-[#E2E8F0] bg-[#112240]">
                      <Image
                        src="/images/webnest-photo-11.jpg"
                        alt="Legal drafting desk with contract and fountain pen"
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-[#0A192F]/82 px-5 py-4 text-white backdrop-blur-[2px]">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                          Drafting, Tax &amp; IP
                        </p>
                        <p className="mt-0.5 font-serif text-base font-semibold">
                          GST, ITR, Legal Contracts &amp; Trademarks
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
