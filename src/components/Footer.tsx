import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ShieldAlert,
  Globe,
} from "lucide-react";
import { HEADER_NAV, SITE_INFO } from "@/data/site-config";

const SERVICE_GROUPS = HEADER_NAV.filter((item) => item.hasDropdown && item.items);

export default function Footer() {
  return (
    <footer className="bg-[#112240] text-[#8892B0]">
      {/* Top Champagne Gold Hairline */}
      <div className="h-[2px] w-full bg-[#D4AF37]/80" />

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-[1240px] px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Contact Column */}
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="inline-block" aria-label={SITE_INFO.brandName}>
              <Image
                src="/images/webnest-white.png"
                alt={SITE_INFO.brandName}
                width={110}
                height={98}
                className="h-[66px] w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#8892B0]/90">
              WebNest Legal Solutions is a Kolkata-based private legal, taxation, and
              business compliance consultancy helping entrepreneurs, startups, and
              established enterprises navigate registrations, filings, and intellectual
              property with structured professional guidance.
            </p>

            <div className="space-y-3 pt-1 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span className="leading-relaxed text-[#8892B0]">
                  {SITE_INFO.address}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-medium text-white transition-colors hover:text-[#E5C76B]"
                >
                  {SITE_INFO.phoneDisplay} ({SITE_INFO.phoneFormatted})
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a
                  href={SITE_INFO.emailHref}
                  className="text-[#8892B0] transition-colors hover:text-[#E5C76B]"
                >
                  {SITE_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a
                  href={SITE_INFO.domain}
                  className="text-[#8892B0] transition-colors hover:text-[#E5C76B]"
                >
                  webnestlegalsolutions.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8892B0] transition-colors hover:text-[#E5C76B]"
                >
                  Chat with us on WhatsApp
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={SITE_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WebNest Legal Solutions on Facebook"
                title="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#D4AF37]/35 bg-[#0A192F] text-[#E5C76B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12.07C22 6.505 17.523 2 12 2S2 6.505 2 12.07c0 5.026 3.657 9.193 8.438 9.95v-7.037H7.898v-2.913h2.54V9.845c0-2.522 1.492-3.915 3.777-3.915 1.094 0 2.238.197 2.238.197v2.476h-1.26c-1.243 0-1.63.775-1.63 1.57v1.897h2.773l-.443 2.913h-2.33V22.02C18.343 21.263 22 17.096 22 12.07Z" />
                </svg>
              </a>
              <a
                href={SITE_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WebNest Legal Solutions on Instagram"
                title="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#D4AF37]/35 bg-[#0A192F] text-[#E5C76B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.65 1.45a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
                </svg>
              </a>
              <a
                href={SITE_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WebNest Legal Solutions on LinkedIn"
                title="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#D4AF37]/35 bg-[#0A192F] text-[#E5C76B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-1.2 14.8v-4.65c0-2.49-1.33-3.65-3.1-3.65-1.43 0-2.07.79-2.43 1.34v-1.15H9.86c.03.75 0 8.11 0 8.11h2.41v-4.53c0-.24.02-.48.09-.66.19-.48.63-.98 1.37-.98.97 0 1.35.74 1.35 1.82v4.35h2.72ZM6.68 8.53c.84 0 1.36-.56 1.36-1.26-.02-.72-.52-1.26-1.34-1.26-.82 0-1.36.54-1.36 1.26 0 .7.52 1.26 1.32 1.26h.02Zm1.2 9.27V9.69H5.48v8.11h2.4Z" />
                </svg>
              </a>
              <a
                href={SITE_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WebNest Legal Solutions on YouTube"
                title="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#D4AF37]/35 bg-[#0A192F] text-[#E5C76B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19C1.96 8.91 1.96 12 1.96 12s0 3.09.46 4.81a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95c.46-1.72.46-4.81.46-4.81s0-3.09-.46-4.81ZM10 15.11V8.89L15.4 12 10 15.11Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Four Service Categories */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-6">
            {SERVICE_GROUPS.map((group) => (
              <div key={group.label}>
                <h3 className="font-serif text-base font-semibold tracking-wide text-white">
                  {group.label}
                </h3>
                <div className="mt-2 h-[1.5px] w-8 bg-[#D4AF37]" />
                <ul className="mt-4 space-y-2.5 text-sm">
                  {group.items?.map((service) => (
                    <li key={service.href}>
                      <Link
                        href={service.href}
                        className="inline-block text-[#8892B0]/90 transition-all duration-200 hover:translate-x-0.5 hover:text-[#E5C76B]"
                      >
                        {service.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Quick Links & Legal Links */}
          <div className="space-y-8 lg:col-span-2">
            <div>
              <h3 className="font-serif text-base font-semibold tracking-wide text-white">
                Quick Links
              </h3>
              <div className="mt-2 h-[1.5px] w-8 bg-[#D4AF37]" />
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/"
                    className="inline-block text-[#8892B0]/90 transition-all duration-200 hover:translate-x-0.5 hover:text-[#E5C76B]"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about-us/"
                    className="inline-block text-[#8892B0]/90 transition-all duration-200 hover:translate-x-0.5 hover:text-[#E5C76B]"
                  >
                    About WebNest
                  </Link>
                </li>
                <li>
                  <Link
                    href="/create-your-website/"
                    className="inline-block text-[#8892B0]/90 transition-all duration-200 hover:translate-x-0.5 hover:text-[#E5C76B]"
                  >
                    Create Your Website
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact/"
                    className="inline-block text-[#8892B0]/90 transition-all duration-200 hover:translate-x-0.5 hover:text-[#E5C76B]"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-base font-semibold tracking-wide text-white">
                Legal &amp; Policies
              </h3>
              <div className="mt-2 h-[1.5px] w-8 bg-[#D4AF37]" />
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/privacy-policy/"
                    className="inline-block text-[#8892B0]/90 transition-all duration-200 hover:translate-x-0.5 hover:text-[#E5C76B]"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-conditions/"
                    className="inline-block text-[#8892B0]/90 transition-all duration-200 hover:translate-x-0.5 hover:text-[#E5C76B]"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/refund-cancellation-policy/"
                    className="inline-block text-[#8892B0]/90 transition-all duration-200 hover:translate-x-0.5 hover:text-[#E5C76B]"
                  >
                    Refund &amp; Cancellation Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/disclaimer/"
                    className="inline-block text-[#8892B0]/90 transition-all duration-200 hover:translate-x-0.5 hover:text-[#E5C76B]"
                  >
                    Disclaimer
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Mandatory Private Consultancy Disclaimer */}
        <div className="mt-12 rounded-sm border border-[#D4AF37]/30 bg-[#0A192F]/80 p-5">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D4AF37]">
                Disclaimer
              </p>
              <p className="text-xs leading-relaxed text-[#8892B0]/95">
                {SITE_INFO.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#0A192F]">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-3 px-4 py-5 pb-20 text-xs text-[#8892B0] sm:flex-row sm:px-6 sm:pb-5 sm:pr-44 lg:px-8 lg:pr-48">
          <p>
            &copy; {new Date().getFullYear()} {SITE_INFO.brandName}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/privacy-policy/" className="transition-colors hover:text-[#E5C76B]">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions/" className="transition-colors hover:text-[#E5C76B]">
              Terms &amp; Conditions
            </Link>
            <Link
              href="/refund-cancellation-policy/"
              className="transition-colors hover:text-[#E5C76B]"
            >
              Refund &amp; Cancellation Policy
            </Link>
            <Link href="/disclaimer/" className="transition-colors hover:text-[#E5C76B]">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
