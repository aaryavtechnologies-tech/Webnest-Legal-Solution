import React from "react";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/site-config";

export default function NotFound() {
  return (
    <section className="bg-[#F8FAFC] pt-32 pb-24">
      <div className="mx-auto max-w-xl px-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
          Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#112240]">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="mt-4 text-base text-[#64748B]">
          The page you requested may have moved or does not exist. Explore our services from
          the homepage or contact our Kolkata consultancy desk directly.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#1E3A8A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#172554]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Home</span>
          </Link>
          <a
            href={SITE_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#112240] px-6 py-3 text-sm font-semibold text-[#112240] transition-colors hover:bg-white"
          >
            <Phone className="h-4 w-4" />
            <span>Call {SITE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
