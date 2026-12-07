import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import {
  Globe,
  Smartphone,
  Search,
  Gauge,
  ShieldCheck,
  Compass,
  Headphones,
  CheckCircle2,
  Phone,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { SITE_INFO } from "@/data/site-config";
import { getMediaBySlug } from "@/data/service-media";
import EnquiryForm from "@/components/EnquiryForm";
import {
  HeroItem,
  HeroImageReveal,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Create Your Website | Brand & Business Website Setup",
  description:
    "Launch a modern, mobile-responsive, SEO-ready business website with WebNest Legal Solutions. Custom layout, domain/hosting setup, and ongoing support.",
  alternates: {
    canonical: "/create-your-website/",
  },
};

const FEATURES = [
  {
    icon: Globe,
    title: "Custom Website Design",
    description:
      "Tailored layouts built around your brand identity, industry tone, and customer conversion goals.",
  },
  {
    icon: Smartphone,
    title: "Responsive Layouts",
    description:
      "Designed to adapt smoothly across desktop monitors, laptops, tablets, Android phones, and iPhones.",
  },
  {
    icon: Search,
    title: "SEO Foundations",
    description:
      "Clean semantic structure, metadata, sitemaps, and search-friendly page hierarchy from day one.",
  },
  {
    icon: Compass,
    title: "User-Friendly Navigation",
    description:
      "Intuitive menus and clear call-to-action paths that help prospective customers reach you effortlessly.",
  },
  {
    icon: Gauge,
    title: "Fast Loading Performance",
    description:
      "Optimized assets and clean code so visitors never wait on slow-loading pages.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Hosting & Ongoing Support",
    description:
      "Guidance on domain selection, reliable hosting setup, SSL security, and post-launch updates.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Understanding Your Needs",
    description:
      "We discuss your business goals, target audience, brand colors, and the pages your company needs.",
  },
  {
    step: "02",
    title: "Design & Development",
    description:
      "Our team structures a clean, credible layout with responsive navigation and clear service presentation.",
  },
  {
    step: "03",
    title: "Content & Features",
    description:
      "We integrate service descriptions, enquiry forms, WhatsApp/call links, and essential legal policies.",
  },
  {
    step: "04",
    title: "Testing & Launch",
    description:
      "Thorough cross-device testing before going live, followed by ongoing maintenance and support.",
  },
];

export default function CreateYourWebsitePage() {
  const pageMedia = getMediaBySlug("create-your-website");

  return (
    <div className="bg-white">
      {/* Full-Bleed Architectural Dark Hero */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-[#112240] pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <HeroImageReveal className="pointer-events-none absolute inset-0">
          <Image
            src={pageMedia.image}
            alt={pageMedia.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#0A192F]/75" />
        </HeroImageReveal>

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <HeroItem delay={0.04} yOffset={10}>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D4AF37]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                Make Your Brand Identity
              </span>
            </div>
          </HeroItem>

          <HeroItem delay={0.12} yOffset={14}>
            <h1 className="mt-4 max-w-4xl font-serif text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-[54px]">
              Create Your Website With Confidence
            </h1>
          </HeroItem>

          <div className="mt-10 grid grid-cols-1 items-end gap-8 border-t border-white/15 pt-8 lg:grid-cols-12">
            <HeroItem delay={0.2} yOffset={12} className="lg:col-span-6">
              <p className="max-w-xl text-base leading-relaxed text-[#8892B0] sm:text-lg">
                Alongside business registration and legal compliance, WebNest Legal
                Solutions helps entrepreneurs, service providers, and startups establish
                a credible, modern online presenceâ€”from domain guidance to final launch.
              </p>
            </HeroItem>

            <HeroItem
              delay={0.28}
              yOffset={10}
              className="flex flex-wrap gap-3.5 lg:col-span-6 lg:justify-end"
            >
              <a
                href="#website-enquiry"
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
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37] hover:text-[#E5C76B]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                <span>Discuss on WhatsApp</span>
              </a>
            </HeroItem>
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1E3A8A]">
                Complete Website Creation
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#112240] sm:text-4xl">
                Why Choose WebNest for Your Website?
              </h2>
              <p className="mt-4 text-base text-[#64748B]">
                We combine clean visual design, structured navigation, and practical
                business functionality so your website earns customer trust immediately.
              </p>
            </div>
          </SectionReveal>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <StaggerItem key={feat.title}>
                  <div className="h-full border border-[#E2E8F0] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:shadow-[0_12px_28px_rgba(10,25,47,0.06)]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#112240] text-[#D4AF37]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-[#112240]">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {feat.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1E3A8A]">
                Workflow
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#112240] sm:text-4xl">
                How We Build Your Website
              </h2>
              <p className="mt-3 text-base text-[#64748B]">
                A straightforward collaborative workflow from initial discovery to
                post-launch support.
              </p>
            </div>
          </SectionReveal>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((st) => (
              <StaggerItem key={st.step}>
                <div className="h-full border border-[#E2E8F0] bg-[#F8FAFC]/70 p-6 transition-colors hover:border-[#D4AF37]">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#D4AF37] bg-[#112240] font-serif text-sm font-bold text-[#D4AF37]">
                    {st.step}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#112240]">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {st.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <SectionReveal delay={0.1}>
            <div className="mt-12 border border-[#E2E8F0] bg-[#F8FAFC] p-7 sm:flex sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Headphones className="mt-0.5 h-6 w-6 shrink-0 text-[#1E3A8A]" />
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#112240]">
                    After-Launch Support Included
                  </h3>
                  <p className="mt-1 text-sm text-[#64748B]">
                    Need policy updates, new service pages, or ongoing guidance? Our team
                    remains available after your website goes live.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-3 sm:mt-0 sm:shrink-0">
                <CheckCircle2 className="h-5 w-5 text-[#1E3A8A]" />
                <span className="text-sm font-semibold text-[#112240]">
                  Startups, SMEs &amp; Professionals
                </span>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Single Website Enquiry Section at Bottom */}
      <section id="website-enquiry" className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-22">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="overflow-hidden border border-[#E2E8F0] bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="flex flex-col justify-between bg-[#112240] p-7 text-white sm:p-9 lg:col-span-5">
                  <div>
                    <span className="inline-block border border-[#D4AF37]/45 bg-[#0A192F] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E5C76B]">
                      {pageMedia.categoryLabel}
                    </span>
                    <h2 className="mt-3 font-serif text-2xl font-bold text-white sm:text-3xl">
                      Request Website Setup Consultation
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#8892B0]">
                      Tell us about your business and website goals, and our team will
                      share a tailored launch plan.
                    </p>
                    <div className="mt-6 overflow-hidden border border-[#D4AF37]/30">
                      <div className="relative aspect-[16/10] w-full">
                        <Image
                          src={pageMedia.image}
                          alt={pageMedia.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 420px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 border-t border-white/15 pt-5 text-xs text-[#8892B0]">
                    <p className="font-semibold text-[#E5C76B]">{pageMedia.caption}</p>
                    <p className="mt-1">Direct Helpline: {SITE_INFO.phoneDisplay}</p>
                  </div>
                </div>
                <div className="p-7 sm:p-10 lg:col-span-7">
                  <EnquiryForm
                    defaultService="Create Your Website"
                    sourcePage="Create Your Website"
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
