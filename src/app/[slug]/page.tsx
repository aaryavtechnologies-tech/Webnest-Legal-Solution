import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  FileText,
  ArrowRight,
  Phone,
  MessageCircle,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { SERVICES, SERVICE_CATEGORIES, getServiceBySlug } from "@/data/services";
import { getMediaBySlug } from "@/data/service-media";
import { SITE_INFO } from "@/data/site-config";
import EnquiryForm from "@/components/EnquiryForm";
import {
  HeroItem,
  HeroImageReveal,
  SectionReveal,
} from "@/components/MotionPrimitives";

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: `/${service.slug}/`,
    },
    openGraph: {
      title: `${service.seoTitle} | WebNest Legal Solutions`,
      description: service.seoDescription,
      url: `${SITE_INFO.domain}/${service.slug}/`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const serviceMedia = getMediaBySlug(service.slug);
  const relatedCategory = SERVICE_CATEGORIES.find(
    (c) => c.key === service.categoryKey
  );
  const siblingServices =
    relatedCategory?.services.filter(
      (item) => item.href !== `/${service.slug}/`
    ) ?? [];

  return (
    <div className="bg-white">
      {/* Full-Bleed Architectural Service Header Banner */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/35 bg-[#112240] pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <HeroImageReveal className="pointer-events-none absolute inset-0">
          <Image
            src={serviceMedia.image}
            alt={serviceMedia.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#0A192F]/78" />
        </HeroImageReveal>

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <HeroItem delay={0.02} yOffset={8}>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#8892B0]"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span className="text-[#E5C76B]">{service.categoryLabel}</span>
              <ChevronRight className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span className="text-white">{service.shortTitle}</span>
            </nav>
          </HeroItem>

          <div className="mt-7 max-w-4xl">
            <HeroItem delay={0.08} yOffset={10}>
              <span className="inline-flex items-center gap-2 border border-[#D4AF37]/45 bg-[#0A192F]/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#E5C76B]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>{service.categoryLabel}</span>
              </span>
            </HeroItem>

            <HeroItem delay={0.14} yOffset={14}>
              <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-[52px]">
                {service.name}
              </h1>
            </HeroItem>
          </div>

          <div className="mt-8 grid grid-cols-1 items-end gap-8 border-t border-white/15 pt-8 lg:grid-cols-12">
            <HeroItem delay={0.2} yOffset={12} className="lg:col-span-6">
              <p className="max-w-xl text-base leading-relaxed text-[#8892B0] sm:text-lg">
                {service.heroSubtitle}
              </p>
              <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-[#D4AF37]">
                {serviceMedia.caption}
              </p>
            </HeroItem>

            <HeroItem
              delay={0.28}
              yOffset={10}
              className="flex flex-col gap-4 lg:col-span-6 lg:items-end"
            >
              <div className="inline-flex flex-wrap items-baseline gap-3 border border-[#D4AF37]/40 bg-[#0A192F]/90 px-5 py-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Starting Fee
                </span>
                <span className="font-sans text-2xl font-bold tracking-tight text-white tabular-nums">
                  {service.startingPrice}
                </span>
                <span className="text-xs text-[#8892B0]">
                  ({service.priceFootnote})
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#service-bottom-enquiry"
                  className="group inline-flex items-center gap-2 rounded-sm bg-[#1E3A8A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#172554]"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/45 bg-[#0A192F]/80 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37] hover:text-[#E5C76B]"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <span>Call {SITE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hello WebNest Legal Solutions, I would like details and consultancy assistance for ${service.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37] hover:text-[#E5C76B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                  <span>WhatsApp Expert</span>
                </a>
              </div>
            </HeroItem>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Main Details */}
            <div className="space-y-14 lg:col-span-8">
              {/* Overview */}
              <SectionReveal>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#112240] sm:text-3xl">
                    Overview
                  </h2>
                  <div className="mt-2 h-[1.5px] w-12 bg-[#D4AF37]" />
                  <p className="mt-5 text-[15.5px] leading-relaxed text-[#1E293B]">
                    {service.overview}
                  </p>
                </div>
              </SectionReveal>

              {/* Pricing Packages */}
              <SectionReveal>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#112240] sm:text-3xl">
                    Consultancy Packages
                  </h2>
                  <div className="mt-2 h-[1.5px] w-12 bg-[#D4AF37]" />
                  <p className="mt-3 text-sm text-[#64748B]">
                    Clear service scopes tailored to your business needs.
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {service.pricingTiers.map((tier) => (
                      <div
                        key={tier.name}
                        className={`flex flex-col border p-6 transition-all duration-200 hover:-translate-y-0.5 ${
                          tier.highlighted
                            ? "border-[#1E3A8A] bg-[#F8FAFC] shadow-[0_12px_28px_rgba(10,25,47,0.08)]"
                            : "border-[#E2E8F0] bg-white hover:border-[#D4AF37]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-serif text-xl font-bold text-[#112240]">
                            {tier.name}
                          </h3>
                          {tier.highlighted && (
                            <span className="border border-[#D4AF37]/60 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#1E3A8A]">
                              Recommended
                            </span>
                          )}
                        </div>
                        <p className="mt-3 font-sans text-3xl font-bold tracking-tight text-[#112240] tabular-nums">
                          {tier.price}
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#64748B]">
                          {tier.note}
                        </p>

                        <ul className="mt-5 space-y-2.5 border-t border-[#E2E8F0] pt-5 text-sm text-[#1E293B]">
                          {tier.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2.5">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-auto pt-6">
                          <a
                            href="#service-bottom-enquiry"
                            className={`inline-flex w-full items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-sm font-semibold transition-colors ${
                              tier.highlighted
                                ? "bg-[#1E3A8A] text-white hover:bg-[#172554]"
                                : "border border-[#112240] text-[#112240] hover:bg-[#112240] hover:text-white"
                            }`}
                          >
                            <span>Get Started</span>
                            <ArrowRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SectionReveal>

              {/* Key Benefits */}
              <SectionReveal>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#112240] sm:text-3xl">
                    Key Advantages
                  </h2>
                  <div className="mt-2 h-[1.5px] w-12 bg-[#D4AF37]" />
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {service.whyItMatters.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                        <p className="text-sm leading-relaxed text-[#1E293B]">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </SectionReveal>

              {/* Eligibility & Documents */}
              <SectionReveal>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div className="border border-[#E2E8F0] bg-white p-6">
                    <h3 className="font-serif text-xl font-bold text-[#112240]">
                      Eligibility &amp; Applicability
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm text-[#64748B]">
                      {service.eligibilityOrScope.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                    <h3 className="flex items-center gap-2 font-serif text-xl font-bold text-[#112240]">
                      <FileText className="h-5 w-5 text-[#1E3A8A]" />
                      <span>Documents Required</span>
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm text-[#1E293B]">
                      {service.documentsRequired.map((doc) => (
                        <li key={doc} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SectionReveal>

              {/* Step-by-Step Workflow */}
              <SectionReveal>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#112240] sm:text-3xl">
                    How WebNest Assists You
                  </h2>
                  <div className="mt-2 h-[1.5px] w-12 bg-[#D4AF37]" />
                  <div className="mt-6 space-y-4">
                    {service.processSteps.map((st, idx) => (
                      <div
                        key={st.title}
                        className="flex items-start gap-4 border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#D4AF37]"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#D4AF37]/60 bg-[#112240] font-serif text-sm font-bold text-[#D4AF37]">
                          0{idx + 1}
                        </div>
                        <div>
                          <h3 className="font-serif text-lg font-semibold text-[#112240]">
                            {st.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-[#64748B]">
                            {st.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SectionReveal>
            </div>

            {/* Right Sidebar */}
            <aside className="space-y-8 lg:sticky lg:top-26 lg:col-span-4 lg:self-start">
              {/* Related Services in Same Category */}
              <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                <h3 className="font-serif text-xl font-bold text-[#112240]">
                  More in {service.categoryLabel}
                </h3>
                <div className="mt-2 h-[1.5px] w-10 bg-[#D4AF37]" />
                <ul className="mt-4 divide-y divide-[#E2E8F0]">
                  {siblingServices.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group flex items-center justify-between py-3 text-sm font-medium text-[#1E293B] transition-colors hover:text-[#1E3A8A]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-4 w-4 text-[#D4AF37] transition-transform group-hover:translate-x-1 group-hover:text-[#1E3A8A]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Support Card */}
              <div className="border border-[#D4AF37]/35 bg-[#112240] p-6 text-white">
                <h3 className="font-serif text-xl font-bold text-white">
                  Need Clarification Before Applying?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8892B0]">
                  Speak with our Kolkata consultancy desk for document guidance and exact
                  statutory fee estimates.
                </p>
                <div className="mt-5 space-y-3 text-sm">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="flex items-center gap-2.5 font-semibold text-[#E5C76B] transition-colors hover:text-white"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{SITE_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#172554]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#E5C76B]" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Single Registration / Enquiry CTA Section at Bottom */}
      <section
        id="service-bottom-enquiry"
        className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-22"
      >
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="overflow-hidden border border-[#E2E8F0] bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Service Context & Image Panel */}
                <div className="flex flex-col justify-between bg-[#112240] p-7 text-white sm:p-9 lg:col-span-5">
                  <div>
                    <span className="inline-block border border-[#D4AF37]/45 bg-[#0A192F] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E5C76B]">
                      {service.categoryLabel}
                    </span>
                    <h2 className="mt-3 font-serif text-2xl font-bold text-white sm:text-3xl">
                      Start Your {service.shortTitle} Enquiry
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#8892B0]">
                      Complete the registration enquiry form and a WebNest Legal Solutions
                      advisor will guide you with document checklists and exact statutory
                      vs. consultancy fees.
                    </p>

                    <div className="mt-6 overflow-hidden border border-[#D4AF37]/30">
                      <div className="relative aspect-[16/10] w-full">
                        <Image
                          src={serviceMedia.image}
                          alt={serviceMedia.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 420px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/15 pt-5 text-xs text-[#8892B0]">
                    <p className="font-semibold text-[#E5C76B]">{serviceMedia.caption}</p>
                    <p className="mt-1">Direct Helpline: {SITE_INFO.phoneDisplay}</p>
                  </div>
                </div>

                {/* Right Single Enquiry Form */}
                <div className="p-7 sm:p-10 lg:col-span-7">
                  <EnquiryForm
                    defaultService={service.name}
                    sourcePage={service.name}
                    showReasonPreview={false}
                  />
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
