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

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Practice Areas" },
  { key: "start-business", label: "Start Business" },
  { key: "filing-drafting", label: "Filing & Drafting" },
  { key: "tax-compliance", label: "Tax & Compliance" },
  { key: "trademark-ip", label: "Trademark & IP" },
  { key: "create-your-website", label: "Create Your Website" },
];

const SERVICE_PRICE_MAP: Record<string, string> = Object.fromEntries(
  SERVICES.map((s) => [`/${s.slug}/`, s.startingPrice])
);

const SERVICE_ICON_MAP: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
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
        <SectionReveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#E2DDD5] pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#C6A477]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#722F43]">
                  Practice Areas &amp; Services
                </span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#24252B] sm:text-4xl lg:text-[44px]">
                Structured Legal &amp; Compliance Assistance Across Every Stage.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#77747A]">
              Explore our complete directory by practice area. Each service page outlines
              eligibility, required documents, process steps, and transparent consultancy fees.
            </p>
          </div>

          {/* Interactive Practice Area Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter practice areas"
            className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#F1F0EE] pb-6"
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
                  className={`rounded-sm px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#722F43] sm:text-[13px] ${
                    selected
                      ? "border border-[#722F43] bg-[#722F43] text-white"
                      : "border border-[#E2DDD5] bg-[#F6F2EC]/60 text-[#24252B] hover:border-[#C6A477] hover:bg-[#F6F2EC]"
                  }`}
                >
                  {tab.label}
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
            className="mt-12 space-y-16"
          >
            {/* 01. START BUSINESS — HORIZONTAL 12-COL EDITORIAL FEATURE */}
            {showBlock("start-business") && (
              <div className="grid grid-cols-1 items-center gap-10 border-b border-[#E2DDD5] pb-16 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <div className="relative pb-3 pr-3">
                    <div
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 left-3 top-3 border border-[#C6A477]/70"
                    />
                    <div className="group relative aspect-[4/3] w-full overflow-hidden border border-[#E2DDD5] bg-[#24252B]">
                      <Image
                        src="/images/about-consultancy.jpg"
                        alt="Advisors reviewing business incorporation and corporate registration documents"
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-serif text-4xl font-bold text-[#C6A477]">01.</span>
                      <h3 className="font-serif text-2xl font-bold tracking-tight text-[#24252B] sm:text-3xl">
                        {catStart.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#E2DDD5] bg-[#F6F2EC] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#722F43]">
                      <Building2 className="h-3.5 w-3.5 text-[#C6A477]" />
                      <span>Entity Incorporation</span>
                    </span>
                  </div>

                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#77747A]">
                    {catStart.shortDescription}
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {catStart.services.map((svc) => {
                      const SvcIcon = SERVICE_ICON_MAP[svc.href] || Building2;
                      const price = SERVICE_PRICE_MAP[svc.href];
                      return (
                        <Link
                          key={svc.href}
                          href={svc.href}
                          className="group/card flex items-center justify-between gap-3 rounded-sm border border-[#E2DDD5] bg-[#F6F2EC]/45 px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6A477] hover:bg-white hover:shadow-[0_10px_24px_rgba(36,37,43,0.06)]"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#E2DDD5] bg-white text-[#722F43] transition-colors group-hover/card:border-[#722F43] group-hover/card:bg-[#722F43] group-hover/card:text-white">
                              <SvcIcon className="h-4 w-4" strokeWidth={1.7} />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-[#24252B] transition-colors group-hover/card:text-[#722F43]">
                                {svc.label}
                              </p>
                              {price && (
                                <p className="text-[11.5px] font-medium text-[#77747A] tabular-nums">
                                  From {price}
                                </p>
                              )}
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#C6A477] transition-transform duration-200 group-hover/card:translate-x-1 group-hover/card:text-[#722F43]" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 02. FILING & DRAFTING + 03. TAX & COMPLIANCE — ASYMMETRIC ARCHITECTURAL SPLIT */}
            {(showBlock("filing-drafting") || showBlock("tax-compliance")) && (
              <div
                className={`grid grid-cols-1 gap-12 border-b border-[#E2DDD5] pb-16 ${
                  showBlock("filing-drafting") && showBlock("tax-compliance")
                    ? "lg:grid-cols-12 lg:gap-0"
                    : ""
                }`}
              >
                {/* 02. FILING & DRAFTING */}
                {showBlock("filing-drafting") && (
                  <div
                    className={
                      showBlock("tax-compliance")
                        ? "lg:col-span-7 lg:border-r lg:border-[#E2DDD5] lg:pr-12"
                        : ""
                    }
                  >
                    <div className="group relative aspect-[16/9] w-full overflow-hidden border border-[#E2DDD5] bg-[#24252B]">
                      <Image
                        src="/images/service-filing-drafting.jpg"
                        alt="Commercial licensing and FSSAI food business compliance desk"
                        fill
                        sizes="(max-width: 1024px) 100vw, 660px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-serif text-4xl font-bold text-[#C6A477]">
                          02.
                        </span>
                        <h3 className="font-serif text-2xl font-bold tracking-tight text-[#24252B] sm:text-3xl">
                          {catFiling.title}
                        </h3>
                      </div>
                      <FileCheck2 className="h-5 w-5 text-[#722F43]" strokeWidth={1.6} />
                    </div>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#77747A]">
                      {catFiling.shortDescription}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-x-6 border-t border-[#E2DDD5] sm:grid-cols-2">
                      {catFiling.services.map((svc) => {
                        const SvcIcon = SERVICE_ICON_MAP[svc.href] || FileCheck2;
                        const price = SERVICE_PRICE_MAP[svc.href];
                        return (
                          <li key={svc.href} className="border-b border-[#F1F0EE]">
                            <Link
                              href={svc.href}
                              className="group/link flex items-center justify-between gap-2 py-3.5 text-sm font-medium text-[#34343A] transition-colors hover:text-[#722F43]"
                            >
                              <span className="flex min-w-0 items-center gap-2.5">
                                <SvcIcon
                                  className="h-4 w-4 shrink-0 text-[#C6A477] transition-colors group-hover/link:text-[#722F43]"
                                  strokeWidth={1.7}
                                />
                                <span className="truncate">{svc.label}</span>
                              </span>
                              <span className="flex shrink-0 items-center gap-2">
                                {price && (
                                  <span className="text-[11px] font-medium text-[#77747A] tabular-nums">
                                    {price}
                                  </span>
                                )}
                                <ArrowRight className="h-3.5 w-3.5 text-[#C6A477] transition-transform duration-200 group-hover/link:translate-x-1 group-hover/link:text-[#722F43]" />
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {/* 03. TAX & COMPLIANCE */}
                {showBlock("tax-compliance") && (
                  <div
                    className={
                      showBlock("filing-drafting")
                        ? "lg:col-span-5 lg:pl-12 lg:pt-6"
                        : ""
                    }
                  >
                    <div className="rounded-sm border border-[#E2DDD5] bg-[#F6F2EC]/65 p-6 sm:p-7">
                      <div className="group relative aspect-[16/10] w-full overflow-hidden border border-[#E2DDD5] bg-[#24252B]">
                        <Image
                          src="/images/service-tax-compliance.jpg"
                          alt="GST registration, tax returns, and legal compliance workspace"
                          fill
                          sizes="(max-width: 1024px) 100vw, 460px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3">
                        <div className="flex items-baseline gap-3">
                          <span className="font-serif text-4xl font-bold text-[#C6A477]">
                            03.
                          </span>
                          <h3 className="font-serif text-2xl font-bold tracking-tight text-[#24252B]">
                            {catTax.title}
                          </h3>
                        </div>
                        <Calculator className="h-5 w-5 text-[#722F43]" strokeWidth={1.6} />
                      </div>
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#77747A]">
                        {catTax.shortDescription}
                      </p>

                      <ul className="mt-6 space-y-2.5">
                        {catTax.services.map((svc) => {
                          const SvcIcon = SERVICE_ICON_MAP[svc.href] || Calculator;
                          const price = SERVICE_PRICE_MAP[svc.href];
                          return (
                            <li key={svc.href}>
                              <Link
                                href={svc.href}
                                className="group/item flex items-center justify-between gap-3 rounded-sm border border-[#E2DDD5] bg-white px-4 py-3 text-sm font-semibold text-[#24252B] transition-all duration-200 hover:border-[#722F43] hover:text-[#722F43]"
                              >
                                <span className="flex items-center gap-2.5">
                                  <SvcIcon
                                    className="h-4 w-4 text-[#C6A477] transition-colors group-hover/item:text-[#722F43]"
                                    strokeWidth={1.7}
                                  />
                                  <span>{svc.label}</span>
                                </span>
                                <span className="flex items-center gap-2">
                                  {price && (
                                    <span className="text-[11.5px] font-medium text-[#77747A] tabular-nums">
                                      {price}
                                    </span>
                                  )}
                                  <ArrowRight className="h-3.5 w-3.5 text-[#C6A477] transition-transform duration-200 group-hover/item:translate-x-1 group-hover/item:text-[#722F43]" />
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 04. TRADEMARK & IP — REFINED DARK LUXURY EDITORIAL BLOCK */}
            {showBlock("trademark-ip") && (
              <div className="border border-[#C6A477]/35 bg-[#24252B] p-7 text-white sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="order-2 lg:order-1 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-serif text-4xl font-bold text-[#C6A477]">
                          04.
                        </span>
                        <h3 className="font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl">
                          {catTrademark.title}
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1.5 border border-[#C6A477]/40 bg-[#1A1B20] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DFC39D]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#C6A477]" />
                        <span>Brand Protection</span>
                      </span>
                    </div>

                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#D4D1CC]">
                      {catTrademark.shortDescription}
                    </p>

                    <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {catTrademark.services.map((svc) => {
                        const SvcIcon = SERVICE_ICON_MAP[svc.href] || ShieldCheck;
                        const price = SERVICE_PRICE_MAP[svc.href];
                        return (
                          <Link
                            key={svc.href}
                            href={svc.href}
                            className="group/dark flex items-center justify-between gap-3 rounded-sm border border-white/12 bg-[#1A1B20]/85 px-4 py-3.5 transition-all duration-200 hover:border-[#C6A477] hover:bg-[#1A1B20]"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <SvcIcon
                                className="h-4 w-4 shrink-0 text-[#C6A477] transition-transform duration-200 group-hover/dark:scale-110"
                                strokeWidth={1.7}
                              />
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-white transition-colors group-hover/dark:text-[#DFC39D]">
                                  {svc.label}
                                </p>
                                {price && (
                                  <p className="text-[11px] text-[#A39F9B] tabular-nums">
                                    From {price}
                                  </p>
                                )}
                              </div>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-[#C6A477] transition-transform duration-200 group-hover/dark:translate-x-1" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <div className="order-1 lg:order-2 lg:col-span-5">
                    <div className="group relative aspect-[4/3] w-full overflow-hidden border border-[#C6A477]/45 bg-[#1A1B20]">
                      <Image
                        src="/images/service-trademark-ip.jpg"
                        alt="Intellectual property and trademark registration desk with legal volumes"
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 05. CREATE YOUR WEBSITE — BESPOKE DIGITAL BRANDING FEATURE */}
            {showBlock("create-your-website") && (
              <div className="grid grid-cols-1 items-center border border-[#E2DDD5] bg-[#F6F2EC] lg:grid-cols-12">
                <div className="p-8 sm:p-10 lg:col-span-7">
                  <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#722F43]">
                    <Sparkles className="h-3.5 w-3.5 text-[#C6A477]" />
                    <span>05 • Digital Brand Presence</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-bold text-[#24252B] sm:text-3xl">
                    Create Your Website With WebNest Legal Solutions
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#77747A] sm:text-[15px]">
                    Build an authoritative, mobile-responsive, SEO-structured business
                    website alongside your company incorporation, GST setup, and trademark
                    protection.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      href="/create-your-website/"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#722F43] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#5A2434]"
                    >
                      <span>Explore Website Creation</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <span className="text-xs font-medium text-[#77747A]">
                      Custom Design • Responsive • SEO Foundations
                    </span>
                  </div>
                </div>
                <div className="group relative h-60 w-full overflow-hidden border-t border-[#E2DDD5] lg:col-span-5 lg:h-full lg:min-h-[260px] lg:border-l lg:border-t-0">
                  <Image
                    src="/images/service-website-design.jpg"
                    alt="Modern corporate website design workspace"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
