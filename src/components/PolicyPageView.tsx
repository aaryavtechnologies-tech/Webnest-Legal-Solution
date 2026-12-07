import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";
import { PolicyDocument } from "@/data/policies";
import { SITE_INFO } from "@/data/site-config";

interface PolicyPageViewProps {
  policy: PolicyDocument;
}

export default function PolicyPageView({ policy }: PolicyPageViewProps) {
  return (
    <div className="bg-[#F8FAFC] pb-20">
      {/* Page Hero */}
      <section className="border-b border-[#D4AF37]/30 bg-[#112240] pt-26 pb-14 text-white sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5C76B] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
            {policy.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8892B0] sm:text-base">
            {policy.subtitle}
          </p>
          <div className="mt-5 inline-flex items-center gap-2 border border-[#D4AF37]/40 bg-[#0A192F] px-3.5 py-1 text-xs font-medium text-[#E5C76B]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>{policy.effectiveNote}</span>
          </div>
        </div>
      </section>

      {/* Policy Document Card */}
      <section className="mx-auto -mt-6 max-w-[960px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-sm border border-[#E2E8F0] bg-white p-7 shadow-sm sm:p-10">
          <div className="space-y-8">
            {policy.sections.map((section) => (
              <div key={section.heading} className="space-y-3">
                <h2 className="font-serif text-xl font-bold text-[#112240] sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] leading-relaxed text-[#64748B]"
                  >
                    {para}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-2 space-y-2 pl-1">
                    {section.bullets.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#1E293B]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E2E8F0] pt-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-sm text-[#64748B]">
              <Mail className="h-4 w-4 text-[#112240]" />
              <span>Questions? Email </span>
              <a
                href={SITE_INFO.emailHref}
                className="font-semibold text-[#112240] hover:underline"
              >
                {SITE_INFO.email}
              </a>
            </div>
            <Link
              href="/contact/"
              className="rounded-sm bg-[#112240] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E3A8A]"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
