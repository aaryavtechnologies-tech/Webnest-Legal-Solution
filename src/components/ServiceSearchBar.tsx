"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, X, Sparkles } from "lucide-react";
import { SERVICES } from "@/data/services";

interface SearchableService {
  title: string;
  href: string;
  category: string;
  startingPrice: string;
  summary: string;
  keywords: string;
}

const SEARCH_CATALOG: SearchableService[] = [
  ...SERVICES.map((s) => ({
    title: s.name,
    href: `/${s.slug}/`,
    category: s.categoryLabel,
    startingPrice: s.startingPrice,
    summary: s.heroSubtitle,
    keywords: `${s.name} ${s.shortTitle} ${s.categoryLabel} ${s.slug.replace(/-/g, " ")} ${s.overview}`.toLowerCase(),
  })),
  {
    title: "Create Your Website",
    href: "/create-your-website/",
    category: "Digital & Branding",
    startingPrice: "Custom Quote",
    summary:
      "Modern, mobile-responsive, SEO-ready business website design and setup for startups and enterprises.",
    keywords:
      "create your website web design brand website domain hosting business website development",
  },
];

// Extra common client search aliases (e.g., "pvt ltd", "food license", "itr", "tm")
const EXTRA_ALIASES: Record<string, string> = {
  "private-limited-company": "pvt ltd pvt. ltd. company incorporation mca cin",
  "llp-registration": "limited liability partnership firm partners mca",
  "one-person-company": "opc single owner solo founder company",
  "import-export-code": "iec dgft customs export import",
  "iso-certifications": "iso 9001 14001 27001 22000 45001 quality certificate",
  "section-8-company": "ngo trust charity non profit 12a 80g",
  "fssai-registration": "food license foscos restaurant cloud kitchen",
  "fssai-renewal": "food license renew foscos",
  "fssai-annual-return-filing": "food return form d1 d2 foscos",
  "trade-license": "municipal shop establishment permit kmc",
  "startup-india-registration": "dpiit startup recognition tax exemption",
  "msme-udyam-registration": "udyog aadhaar msme small business certificate",
  "gst-registration": "gstin goods services tax number",
  "gst-return-filing": "gstr 1 gstr 3b gstr 9 monthly gst filing",
  "drafting-and-filing": "contract agreement mou nda affidavit legal notice",
  "income-tax-return-filing-online": "itr income tax return filing salaried business",
  "trademark-registration": "tm brand name logo registration ip india",
  "trademark-objection": "examination report section 9 section 11 reply",
  "trademark-opposition": "tm-o counter statement journal opposition",
  "trademark-hearing": "show cause vc hearing trademark attorney",
  copyright: "artistic literary software code book logo copyright",
};

const QUICK_PICKS = [
  { label: "Private Limited Company", href: "/private-limited-company/" },
  { label: "GST Registration", href: "/gst-registration/" },
  { label: "FSSAI Registration", href: "/fssai-registration/" },
  { label: "Trademark Registration", href: "/trademark-registration/" },
  { label: "Income Tax Return", href: "/income-tax-return-filing-online/" },
  { label: "MSME Udyam", href: "/msme-udyam-registration/" },
];

export default function ServiceSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const enrichedCatalog = useMemo(() => {
    return SEARCH_CATALOG.map((item) => {
      const slug = item.href.replace(/^\/|\/$/g, "");
      const alias = EXTRA_ALIASES[slug] || "";
      return {
        ...item,
        searchText: `${item.keywords} ${alias}`,
      };
    });
  }, []);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    const tokens = trimmed.split(/\s+/).filter(Boolean);
    return enrichedCatalog.filter((item) =>
      tokens.every((token) => item.searchText.includes(token))
    );
  }, [query, enrichedCatalog]);

  const showResults = isFocused && query.trim().length > 0;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showResults || results.length === 0) {
      if (e.key === "Escape") {
        setIsFocused(false);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = activeIndex >= 0 ? results[activeIndex] : results[0];
      if (target) {
        setIsFocused(false);
        router.push(target.href);
      }
    } else if (e.key === "Escape") {
      setIsFocused(false);
    }
  };

  return (
    <div ref={containerRef} className="relative mx-auto max-w-[1240px]">
      <div className="border border-[#E2E8F0] bg-white px-5 py-5 sm:px-8 sm:py-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
          <div className="shrink-0">
            <label
              htmlFor="home-service-search"
              className="font-serif text-lg font-bold text-[#112240]"
            >
              Find the Service You Need
            </label>
            <p className="text-xs text-[#64748B]">
              Search across registration, licensing, tax &amp; IP
            </p>
          </div>

          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1E3A8A]"
            />
            <input
              id="home-service-search"
              type="search"
              role="combobox"
              aria-expanded={showResults}
              aria-controls="service-search-listbox"
              aria-autocomplete="list"
              value={query}
              onFocus={() => setIsFocused(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(-1);
                setIsFocused(true);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Try â€œPrivate Limitedâ€, â€œGST Registrationâ€, â€œFSSAIâ€, â€œTrademarkâ€, or â€œITRâ€..."
              className="w-full rounded-sm border border-[#E2E8F0] bg-[#F8FAFC]/55 py-3 pl-11 pr-10 text-[15px] text-[#1E293B] placeholder:text-[#64748B]/70 transition-colors focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
            />

            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveIndex(-1);
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm p-1 text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#112240]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Popular Service Shortcuts */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#F1F5F9] pt-3.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4AF37]">
            <Sparkles className="h-3 w-3 text-[#D4AF37]" />
            Popular
          </span>
          {QUICK_PICKS.map((pick) => (
            <Link
              key={pick.href}
              href={pick.href}
              className="text-xs font-medium text-[#1E293B] underline-offset-4 transition-colors hover:text-[#1E3A8A] hover:underline"
            >
              {pick.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Live Search Results Dropdown */}
      {showResults && (
        <div
          id="service-search-listbox"
          role="listbox"
          aria-label="Matching legal and compliance services"
          className="absolute inset-x-0 top-full z-30 mt-1 max-h-[380px] overflow-y-auto rounded-sm border border-[#E2E8F0] bg-white shadow-[0_16px_36px_rgba(10,25,47,0.12)]"
        >
          {results.length > 0 ? (
            <ul className="divide-y divide-[#F1F5F9] py-1">
              {results.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li
                    key={item.href}
                    role="option"
                    aria-selected={isSelected}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsFocused(false)}
                      className={`flex items-center justify-between gap-4 px-5 py-3.5 transition-colors ${
                        isSelected ? "bg-[#F8FAFC]" : "hover:bg-[#F8FAFC]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[15px] font-semibold text-[#112240]">
                            {item.title}
                          </span>
                          <span className="rounded-full bg-[#112240]/8 px-2.5 py-0.5 text-[11px] font-medium text-[#1E3A8A]">
                            {item.category}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[#64748B]">
                          {item.summary}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="hidden text-xs font-semibold text-[#112240] tabular-nums sm:inline">
                          {item.startingPrice}
                        </span>
                        <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-6 py-7 text-center">
              <p className="text-sm font-semibold text-[#112240]">
                No exact service match found for &ldquo;{query.trim()}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#64748B]">
                Our consultancy team handles custom compliance &amp; legal requirements too.
              </p>
              <a
                href="#contact-enquiry"
                onClick={() => setIsFocused(false)}
                className="mt-3 inline-flex items-center gap-1.5 rounded-sm bg-[#112240] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E3A8A]"
              >
                <span>Ask Our Experts</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
