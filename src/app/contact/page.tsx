import React from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { SITE_INFO } from "@/data/site-config";
import EnquiryForm from "@/components/EnquiryForm";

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
    <div className="bg-[#F1F0EE]">
      {/* Banner */}
      <section className="bg-charcoal-architectural py-14 text-white sm:py-18">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A477]">
            Get in Touch
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Contact WebNest Legal Solutions
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Speak with our Kolkata consultancy team for transparent advice on company
            registrations, FSSAI, GST, income tax returns, legal drafting, and trademark
            protection.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Info + Map Card */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-sm border border-[#C6A477]/30 bg-white p-7 shadow-sm">
                <h2 className="font-serif text-2xl font-bold text-[#24252B]">
                  Office &amp; Direct Contacts
                </h2>
                <div className="mt-2 h-0.5 w-10 bg-[#C6A477]" />

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#24252B]/8 text-[#722F43]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#24252B]">
                        Kolkata Office Address
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#77747A]">
                        {SITE_INFO.brandName}
                        <br />
                        {SITE_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#24252B]/8 text-[#722F43]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#24252B]">
                        Phone Numbers
                      </h3>
                      <div className="mt-1 space-y-1 text-sm">
                        <p>
                          <a
                            href={SITE_INFO.phoneHref}
                            className="font-semibold text-[#722F43] hover:underline"
                          >
                            {SITE_INFO.phoneDisplay} ({SITE_INFO.phoneFormatted})
                          </a>
                        </p>
                        <p>
                          <a
                            href={SITE_INFO.secondaryPhoneHref}
                            className="font-medium text-[#77747A] hover:text-[#24252B] hover:underline"
                          >
                            {SITE_INFO.secondaryPhoneDisplay}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#24252B]/8 text-[#722F43]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#24252B]">
                        Email Support
                      </h3>
                      <a
                        href={SITE_INFO.emailHref}
                        className="mt-1 inline-block text-sm font-medium text-[#722F43] hover:underline"
                      >
                        {SITE_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#24252B]/8 text-[#722F43]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#24252B]">
                        Consultation Hours
                      </h3>
                      <p className="mt-1 text-sm text-[#77747A]">
                        {SITE_INFO.businessHours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Embedded Office Map */}
                <div className="mt-6 overflow-hidden rounded-sm border border-[#E2DDD5] bg-[#F6F2EC]">
                  <div className="relative h-48 w-full bg-slate-200">
                    <iframe
                      title="WebNest Legal Solutions — Tobacco House, Kolkata Office Map"
                      src={SITE_INFO.mapsEmbedUrl}
                      referrerPolicy="no-referrer-when-downgrade"
                      className="relative z-10 h-full w-full border-0"
                    />
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5 text-xs text-[#77747A]">
                    <span>Tobacco House, Kolkata 700001</span>
                    <a
                      href={SITE_INFO.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#722F43] hover:underline"
                    >
                      <span>Open Map</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#722F43] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5A2434]"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Start WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Enquiry Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-sm border border-[#C6A477]/30 bg-white p-7 shadow-sm sm:p-10">
                <h2 className="font-serif text-2xl font-bold text-[#24252B]">
                  Send Us an Enquiry
                </h2>
                <p className="mt-2 mb-7 text-sm text-[#77747A]">
                  Share your requirement below and a consultant will get back to you promptly.
                </p>
                <EnquiryForm sourcePage="Contact Page" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
