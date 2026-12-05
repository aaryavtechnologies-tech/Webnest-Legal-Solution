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
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#24252B] py-16 text-white sm:py-20">
        <div className="absolute inset-0">
          <Image
            src={pageMedia.image}
            alt={pageMedia.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1A1B20]/95 via-[#24252B]/90 to-[#24252B]/80"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A477]/45 bg-[#1A1B20]/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#DFC39D]">
                Make Your Brand Identity
              </span>
              <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[46px]">
                Create Your Website With Confidence
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Alongside business registration and legal compliance, WebNest Legal Solutions
                helps entrepreneurs, service providers, and startups establish a credible,
                modern online presence—from domain guidance to final launch.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <a
                  href="#website-enquiry"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#722F43] px-5 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#5A2434]"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-[#DFC39D]" />
                  <span>Call {SITE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#DFC39D]" />
                  <span>Discuss on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-white/15 bg-[#1A1B20]/70 shadow-2xl">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={pageMedia.image}
                    alt={pageMedia.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1A1B20]/90 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 px-5 py-4">
                    <span className="text-xs font-medium text-slate-100 sm:text-sm">
                      {pageMedia.caption}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="bg-[#F6F2EC] py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A477]">
              Complete Website Creation
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#24252B] sm:text-4xl">
              Why Choose WebNest for Your Website?
            </h2>
            <p className="mt-4 text-base text-[#77747A]">
              We combine clean visual design, structured navigation, and practical business
              functionality so your website earns customer trust immediately.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-sm border border-[#E2DDD5] bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#24252B] text-[#C6A477]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#24252B]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#77747A]">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold text-[#24252B] sm:text-4xl">
              How We Build Your Website
            </h2>
            <p className="mt-3 text-base text-[#77747A]">
              A straightforward collaborative workflow from initial discovery to post-launch
              support.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((st) => (
              <div
                key={st.step}
                className="rounded-sm border border-[#E2DDD5] bg-[#F6F2EC]/70 p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#24252B] font-serif text-sm font-bold text-[#C6A477]">
                  {st.step}
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#24252B]">
                  {st.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77747A]">
                  {st.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-sm border border-[#24252B]/15 bg-[#F6F2EC] p-7 sm:flex sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Headphones className="mt-0.5 h-6 w-6 shrink-0 text-[#722F43]" />
              <div>
                <h3 className="font-serif text-xl font-bold text-[#24252B]">
                  After-Launch Support Included
                </h3>
                <p className="mt-1 text-sm text-[#77747A]">
                  Need policy updates, new service pages, or ongoing guidance? Our team remains
                  available after your website goes live.
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3 sm:mt-0 sm:shrink-0">
              <CheckCircle2 className="h-5 w-5 text-[#15803D]" />
              <span className="text-sm font-semibold text-[#24252B]">
                Startups, SMEs &amp; Professionals
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Single Website Enquiry Section at Bottom */}
      <section id="website-enquiry" className="bg-[#F6F2EC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-sm border border-[#E2DDD5] bg-white shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex flex-col justify-between bg-[#24252B] p-7 text-white sm:p-9 lg:col-span-5">
                <div>
                  <span className="inline-block rounded-full bg-[#C6A477]/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#DFC39D]">
                    {pageMedia.categoryLabel}
                  </span>
                  <h2 className="mt-3 font-serif text-2xl font-bold text-white sm:text-3xl">
                    Request Website Setup Consultation
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Tell us about your business and website goals, and our team will share a
                    tailored launch plan.
                  </p>
                  <div className="mt-6 overflow-hidden rounded-sm border border-white/15">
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
                <div className="mt-6 border-t border-white/15 pt-5 text-xs text-slate-300">
                  <p className="font-semibold text-[#DFC39D]">{pageMedia.caption}</p>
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
        </div>
      </section>
    </div>
  );
}
