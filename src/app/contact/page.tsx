import React from "react";
import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  Globe,
} from "lucide-react";
import { SITE_INFO } from "@/data/site-config";
import EnquiryForm from "@/components/EnquiryForm";
import { HeroItem, SectionReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact Us | Kolkata Legal & Compliance Consultancy",
  description:
    "Contact WebNest Legal Solutions at Tobacco House, Lal Bazar Street, Kolkata 700001. Call 062916 87255, WhatsApp, or submit an online enquiry for legal and compliance assistance.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-[#F6F2EC]">
      {/* Architectural Charcoal Header Banner */}
      <section className="border-b border-[#C6A477]/30 bg-[#24252B] pt-26 pb-16 text-white sm:pt-30 sm:pb-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <HeroItem delay={0.04} yOffset={10}>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C6A477]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A477]">
                Consultation Desk
              </span>
            </div>
          </HeroItem>
          <HeroItem delay={0.12} yOffset={14}>
            <h1 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Contact WebNest Legal Solutions
            </h1>
          </HeroItem>
          <HeroItem delay={0.2} yOffset={12}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D4D1CC]">
              Speak with our Kolkata consultancy team for transparent guidance on company
              registrations, FSSAI, GST, income tax returns, legal drafting, and
              trademark protection.
            </p>
          </HeroItem>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Info + Map Card */}
            <SectionReveal className="space-y-6 lg:col-span-5">
              <div className="border border-[#C6A477]/40 bg-[#24252B] p-7 text-white sm:p-9">
                <h2 className="font-serif text-2xl font-bold text-white">
                  Office &amp; Direct Contacts
                </h2>
                <div className="mt-2 h-[1.5px] w-10 bg-[#C6A477]" />

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C6A477]/35 bg-[#1A1B20] text-[#C6A477]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C6A477]">
                        Kolkata Office Address
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#D4D1CC]">
                        {SITE_INFO.brandName}
                        <br />
                        {SITE_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C6A477]/35 bg-[#1A1B20] text-[#C6A477]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C6A477]">
                        Phone
                      </h3>
                      <div className="mt-1 space-y-1 text-sm">
                        <p>
                          <a
                            href={SITE_INFO.phoneHref}
                            className="font-semibold text-white transition-colors hover:text-[#DFC39D]"
                          >
                            {SITE_INFO.phoneDisplay} ({SITE_INFO.phoneFormatted})
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C6A477]/35 bg-[#1A1B20] text-[#C6A477]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C6A477]">
                        Email Support
                      </h3>
                      <a
                        href={SITE_INFO.emailHref}
                        className="mt-1 inline-block text-sm font-medium text-white transition-colors hover:text-[#DFC39D]"
                      >
                        {SITE_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C6A477]/35 bg-[#1A1B20] text-[#C6A477]">
                      <Globe className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C6A477]">
                        Official Website
                      </h3>
                      <a
                        href={SITE_INFO.domain}
                        className="mt-1 inline-block text-sm font-medium text-white transition-colors hover:text-[#DFC39D]"
                      >
                        {SITE_INFO.domain}/
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C6A477]/35 bg-[#1A1B20] text-[#C6A477]">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C6A477]">
                        Consultation Hours
                      </h3>
                      <p className="mt-1 text-sm text-[#D4D1CC]">
                        {SITE_INFO.businessHours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Embedded Office Map */}
                <div className="mt-6 overflow-hidden border border-[#C6A477]/35 bg-[#1A1B20]">
                  <div className="relative h-48 w-full bg-[#F1F0EE]">
                    <iframe
                      title="WebNest Legal Solutions — Tobacco House, Kolkata Office Map"
                      src={SITE_INFO.mapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="relative z-10 h-full w-full border-0"
                    />
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5 text-xs text-[#D4D1CC]">
                    <span>Tobacco House, Kolkata 700001</span>
                    <a
                      href={SITE_INFO.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#DFC39D] transition-colors hover:text-white"
                    >
                      <span>Open Map</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/15 pt-5">
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#722F43] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5A2434]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#DFC39D]" />
                    <span>Start WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </SectionReveal>

            {/* Enquiry Form Card */}
            <SectionReveal delay={0.08} className="lg:col-span-7">
              <div className="h-full border border-[#E2DDD5] bg-white p-7 sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-[#C6A477]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#722F43]">
                    Online Enquiry
                  </span>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-bold text-[#24252B] sm:text-3xl">
                  Send Us an Enquiry
                </h2>
                <p className="mt-2 mb-7 text-sm text-[#77747A]">
                  Share your requirement below and a consultant will get back to you
                  promptly.
                </p>
                <EnquiryForm sourcePage="Contact Page" />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
