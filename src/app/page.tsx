import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Compass,
  ClipboardCheck,
  IndianRupee,
  Headphones,
  Laptop,
  Layers,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Scale,
  Info,
  Globe,
  Rocket,
  Store,
  HeartHandshake,
  ShoppingBag,
  Landmark,
  Briefcase,
  ExternalLink,
} from "lucide-react";
import { SITE_INFO } from "@/data/site-config";
import HeroSection from "@/components/HeroSection";
import EnquiryForm from "@/components/EnquiryForm";
import PracticeAreasSection from "@/components/PracticeAreasSection";
import ComplianceNetworkSection from "@/components/ComplianceNetworkSection";
import FaqSection from "@/components/FaqSection";
import {
  SectionReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";

const WHY_WEBNEST_POINTS = [
  {
    icon: Compass,
    title: "Structured Legal Guidance",
    description:
      "Clear direction on choosing the right corporate entity, regulatory permit, tax registration, or IP filing pathway from the outset.",
  },
  {
    icon: ClipboardCheck,
    title: "Methodical Documentation",
    description:
      "Tailored checklists and pre-submission verification across MCA, FoSCoS FSSAI, GST, Income Tax, and Trademark Registry filings.",
  },
  {
    icon: IndianRupee,
    title: "Transparent Consultancy Fees",
    description:
      "Upfront clarity separating our professional consultancy fee from applicable statutory government charges before any work begins.",
  },
  {
    icon: Headphones,
    title: "Responsive Human Support",
    description:
      "Direct access to our Kolkata desk by phone, email, and WhatsApp whenever you need updates or clarification on documentation.",
  },
  {
    icon: Laptop,
    title: "Convenient Online Coordination",
    description:
      "Share required records digitally and manage business registrations or periodic compliance from anywhere in India.",
  },
  {
    icon: Layers,
    title: "Continuity Across Stages",
    description:
      "Consistent support from initial company formation through tax filings, commercial drafting, brand protection, and website launch.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Share Your Requirement",
    description:
      "Submit your business registration, licensing, taxation, drafting, or trademark need through our enquiry form, phone, or WhatsApp.",
  },
  {
    step: "02",
    title: "Discuss the Service",
    description:
      "An advisor reviews your scope, clarifies statutory eligibility and fee breakdowns, and provides a clear document checklist.",
  },
  {
    step: "03",
    title: "Documentation and Processing",
    description:
      "Our team prepares, verifies, and files your applications, agreements, or returns accurately with the relevant authorities.",
  },
  {
    step: "04",
    title: "Updates and Completion",
    description:
      "Receive timely milestone updates, registration certificates or filing acknowledgments, and guidance for ongoing compliance.",
  },
];

const CLIENT_NETWORK = [
  {
    icon: Rocket,
    title: "Startups & Founders",
    scope: "Pvt Ltd â€¢ OPC â€¢ Startup India",
    href: "/private-limited-company/",
  },
  {
    icon: Store,
    title: "MSMEs & Local Enterprises",
    scope: "Udyam â€¢ Trade License â€¢ FSSAI",
    href: "/msme-udyam-registration/",
  },
  {
    icon: HeartHandshake,
    title: "NGOs & Non-Profits",
    scope: "Section 8 â€¢ Governance â€¢ Filings",
    href: "/section-8-company/",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce & Exporters",
    scope: "Trademark â€¢ GST â€¢ DGFT IEC",
    href: "/trademark-registration/",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. CORPORATE SPLIT HERO */}
      <HeroSection />

      {/* 2. SERVICES OVERVIEW (INTERACTIVE FILTER + ARCHITECTURAL GRIDS) */}
      <PracticeAreasSection />

      {/* 2B. CONNECTED COMPLIANCE PATHWAYS (INTERACTIVE MATRIX & CONSTELLATION) */}
      <ComplianceNetworkSection />

      {/* 3. ABOUT WEBNEST (EDITORIAL SPLIT TYPOGRAPHY + CURATED GALLERY STRIP) */}
      <section
        id="about-webnest"
        className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#D4AF37]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1E3A8A]">
                    About WebNest Legal Solutions
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-snug text-[#112240] sm:text-4xl lg:text-[44px]">
                  Dependable Guidance for Every Statutory &amp; Brand Formalities Desk.
                </h2>
                <div className="mt-5 h-[2px] w-16 bg-[#D4AF37]" />
              </div>

              <div className="space-y-5 lg:col-span-7">
                <p className="text-base leading-relaxed text-[#1E293B] sm:text-[17px]">
                  WebNest Legal Solutions is a Kolkata-based private legal and business
                  compliance consultancy assisting entrepreneurs, startups, MSMEs, and
                  non-profit organizations with company registrations, trademark
                  services, taxation, documentation, and regulatory compliance.
                </p>
                <p className="text-[15.5px] leading-relaxed text-[#64748B]">
                  We work closely with clients to clarify entity choices, organize
                  accurate paperwork before submission, disclose consultancy versus
                  statutory charges upfront, and coordinate filings smoothly from initial
                  enquiry to completion.
                </p>

                <div className="flex items-start gap-3 border-l-2 border-[#1E3A8A] bg-white p-4">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A8A]" />
                  <p className="text-sm leading-relaxed text-[#1E293B]">
                    <strong className="font-semibold text-[#112240]">
                      Private Consultancy Disclosure:
                    </strong>{" "}
                    WebNest Legal Solutions is an independent private consultancy and is{" "}
                    <strong>not a government website</strong>. Fees collected are
                    consultancy fees for advisory, documentation, and filing assistance.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <Link
                    href="/about-us/"
                    className="group inline-flex items-center gap-2 rounded-sm bg-[#1E3A8A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#172554]"
                  >
                    <span>About Our Consultancy</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/contact/"
                    className="editorial-underline text-sm font-semibold text-[#112240] transition-colors hover:text-[#1E3A8A]"
                  >
                    Visit Contact Page
                  </Link>
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* 2-Column Editorial Visual Strip Below Copy (Zero side-by-side text clutter) */}
          <SectionReveal delay={0.1} className="mt-14">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="group relative aspect-[16/10] overflow-hidden border border-[#E2E8F0] bg-[#112240] md:col-span-7">
                <Image
                  src="/images/webnest-photo-03.jpg"
                  alt="Founders discussing business registration and legal formalities with an advisor"
                  fill
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 border-t border-[#D4AF37]/40 bg-[#0A192F]/82 px-5 py-3.5 text-white backdrop-blur-[2px]">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                    Direct Founder Coordination
                  </span>
                </div>
              </div>

              <div className="group relative aspect-[16/10] overflow-hidden border border-[#E2E8F0] bg-[#112240] md:col-span-5">
                <Image
                  src="/images/webnest-photo-04.jpg"
                  alt="Executive legal consultancy suite overlooking city skyline"
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 border-t border-[#D4AF37]/40 bg-[#0A192F]/82 px-5 py-3.5 text-white backdrop-blur-[2px]">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                    Tobacco House â€¢ Kolkata Advisory Desk
                  </span>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 4. WHY CHOOSE WEBNEST (CHARCOAL 3x2 ARCHITECTURAL LEDGER â€” PURE TYPOGRAPHIC GRID) */}
      <section className="bg-[#112240] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="grid grid-cols-1 items-end gap-6 border-b border-[#D4AF37]/30 pb-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#D4AF37]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                    Why Choose WebNest
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-snug text-white sm:text-4xl lg:text-[42px]">
                  Disciplined Execution. Transparent Advisory.
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="max-w-lg text-sm leading-relaxed text-[#8892B0] sm:text-[15px]">
                  Built around methodical paperwork, upfront fee communication, and
                  accessible human coordination across every stage of your business.
                </p>
              </div>
            </div>
          </SectionReveal>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_WEBNEST_POINTS.map((point, idx) => {
              const Icon = point.icon;
              return (
                <StaggerItem key={point.title}>
                  <div className="group flex h-full flex-col justify-between border border-white/12 bg-[#0A192F]/70 p-7 transition-all duration-200 hover:border-[#D4AF37]/70 hover:bg-[#0A192F]">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#D4AF37]/35 bg-[#112240] text-[#D4AF37] transition-colors duration-200 group-hover:border-[#1E3A8A] group-hover:bg-[#1E3A8A] group-hover:text-white">
                          <Icon className="h-4.5 w-4.5" strokeWidth={1.6} />
                        </div>
                        <span className="font-serif text-sm font-semibold text-[#D4AF37]/80">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-6 font-serif text-xl font-semibold text-white">
                        {point.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#8892B0]">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. HOW IT WORKS (EXACT FOUR-STEP HORIZONTAL / VERTICAL TIMELINE) */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-26">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#D4AF37]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1E3A8A]">
                    How It Works
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-3xl font-bold text-[#112240] sm:text-4xl">
                  A Four-Step Process Built for Clarity
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#64748B]">
                From your initial requirement to final submission and delivery, every
                step follows a clear, documented path.
              </p>
            </div>
          </SectionReveal>

          {/* Desktop Horizontal Timeline */}
          <div className="relative mt-14 hidden lg:block">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-6 h-px bg-[#D4AF37]/70"
            />
            <StaggerContainer className="grid grid-cols-4 gap-8" stagger={0.09}>
              {HOW_IT_WORKS_STEPS.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="group relative pt-14">
                    <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center border border-[#D4AF37] bg-[#F8FAFC] font-serif text-xl font-bold text-[#1E3A8A] transition-colors duration-200 group-hover:border-[#1E3A8A] group-hover:bg-[#1E3A8A] group-hover:text-white">
                      {item.step}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#112240]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Mobile & Tablet Vertical Timeline */}
          <div className="relative mt-10 space-y-8 border-l border-[#D4AF37] pl-6 lg:hidden">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div key={item.step} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] top-1.5 h-3 w-3 rounded-full border border-[#1E3A8A] bg-[#F8FAFC]"
                />
                <span className="font-serif text-2xl font-bold text-[#D4AF37]">
                  {item.step}
                </span>
                <h3 className="mt-1 font-serif text-lg font-semibold text-[#112240]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BUSINESS AND COMPLIANCE SUPPORT (SPLIT TYPOGRAPHY + WIDE PANORAMIC SHOWCASE) */}
      <section className="border-b border-[#E2E8F0] bg-[#F1F5F9] py-20 lg:py-26">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#D4AF37]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1E3A8A]">
                    Business &amp; Compliance Support
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-snug text-[#112240] sm:text-4xl">
                  Coordinated Support Across Entities, Taxes &amp; Brand Protection.
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-[15.5px] leading-relaxed text-[#1E293B]">
                  Operating a compliant business in India often requires navigating
                  multiple statutory portalsâ€”MCA incorporation filings, municipal and food
                  safety licenses, GST and income tax returns, and Trademark Registry
                  submissions.
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">
                  WebNest Legal Solutions brings these workstreams under one structured
                  coordination desk, aligning CA/CS compliance, legal drafting, and IP
                  protection for every stage of growth.
                </p>
              </div>
            </div>
          </SectionReveal>

          {/* Wide Panoramic Architectural Legal Feature */}
          <SectionReveal delay={0.08} className="mt-10">
            <div className="relative pb-3 pr-3 sm:pb-4 sm:pr-4">
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 left-4 top-4 border border-[#D4AF37]/75"
              />
              <div className="group relative aspect-[16/7] w-full overflow-hidden border border-[#E2E8F0] bg-[#112240] sm:aspect-[5/2]">
                <Image
                  src="/images/webnest-photo-05.jpg"
                  alt="Legal consultancy desk with bronze scales of justice, gavel, commercial contract, and skyline"
                  fill
                  sizes="(max-width: 1240px) 100vw, 1200px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </SectionReveal>

          {/* Client Segments */}
          <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CLIENT_NETWORK.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <Link
                    href={item.href}
                    className="group block h-full border border-[#E2E8F0] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:shadow-[0_12px_28px_rgba(10,25,47,0.06)]"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-[#1E3A8A]" strokeWidth={1.6} />
                      <ArrowRight className="h-4 w-4 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#1E3A8A]" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-bold text-[#112240]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-[#64748B]">
                      {item.scope}
                    </p>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Three Advisory Desks */}
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E2E8F0] pt-10 md:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A8A]" />
              <div>
                <p className="text-sm font-semibold text-[#112240]">
                  Corporate &amp; Tax Filing Desk
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  MCA incorporation, ROC formalities, GST registration, GST returns, and
                  income tax filing support.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Scale className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A8A]" />
              <div>
                <p className="text-sm font-semibold text-[#112240]">
                  Legal Drafting &amp; IP Advisory
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  Commercial agreements, legal notices, trademark examination replies,
                  oppositions, hearings, and copyright filings.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A8A]" />
              <div>
                <p className="text-sm font-semibold text-[#112240]">
                  Dedicated Client Coordination
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  Clear document checklists, status updates, and online assistance from
                  our Kolkata consultancy office.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <FaqSection />

      {/* 8. CONSULTATION / ENQUIRY CTA */}
      <section className="border-y border-[#D4AF37]/30 bg-[#112240] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#D4AF37]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                    Start Your Consultation
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-3xl font-bold leading-snug text-white sm:text-4xl">
                  Ready to Register, File, or Protect Your Business?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#8892B0] sm:text-base">
                  Share your requirement for a structured checklist and transparent fee
                  estimate from our Kolkata consultancy desk.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact-enquiry"
                  className="group inline-flex items-center gap-2 rounded-sm bg-[#1E3A8A] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#172554]"
                >
                  <span>Request a Consultation</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/50 bg-[#0A192F] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37] hover:text-[#E5C76B]"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37] hover:text-[#E5C76B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 9. CONTACT SECTION */}
      <section id="contact-enquiry" className="bg-[#F8FAFC] py-20 lg:py-26">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Charcoal Verified Office Details + Map */}
            <SectionReveal className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between border border-[#D4AF37]/40 bg-[#112240] p-7 text-white sm:p-9">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="h-px w-6 bg-[#D4AF37]" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                      Consultation Desk
                    </span>
                  </div>
                  <h2 className="mt-3 font-serif text-3xl font-bold text-white">
                    {SITE_INFO.brandName}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#8892B0]">
                    Connect directly with our Kolkata office or send your requirement for
                    prompt professional assistance.
                  </p>

                  <div className="mt-7 space-y-5 border-t border-[#D4AF37]/25 pt-6">
                    <div className="flex items-start gap-3.5">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                          Phone
                        </p>
                        <a
                          href={SITE_INFO.phoneHref}
                          className="mt-0.5 inline-block text-base font-semibold text-white transition-colors hover:text-[#E5C76B]"
                        >
                          {SITE_INFO.phoneDisplay}
                        </a>
                        <p className="text-xs text-[#8892B0]/85">
                          {SITE_INFO.businessHours}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                          Email
                        </p>
                        <a
                          href={SITE_INFO.emailHref}
                          className="mt-0.5 inline-block text-sm font-medium text-white transition-colors hover:text-[#E5C76B]"
                        >
                          {SITE_INFO.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                          Website
                        </p>
                        <a
                          href={SITE_INFO.domain}
                          className="mt-0.5 inline-block text-sm font-medium text-white transition-colors hover:text-[#E5C76B]"
                        >
                          {SITE_INFO.domain}/
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                          Business Address
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#8892B0] sm:text-sm">
                          {SITE_INFO.address}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Embedded Office Map */}
                  <div className="mt-6 border border-[#D4AF37]/30 bg-[#0A192F]">
                    <div className="relative h-44 w-full bg-[#F1F5F9]">
                      <iframe
                        title="WebNest Legal Solutions â€” Tobacco House, Kolkata Office Map"
                        src={SITE_INFO.mapsEmbedUrl}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="relative z-10 h-full w-full border-0"
                      />
                    </div>
                    <div className="flex items-center justify-between px-3.5 py-2 text-xs text-[#8892B0]">
                      <span>Tobacco House, Kolkata 700001</span>
                      <a
                        href={SITE_INFO.mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#E5C76B] transition-colors hover:text-white"
                      >
                        <span>Open Map</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/15 pt-5">
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#1E3A8A] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#172554]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#E5C76B]" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </SectionReveal>

            {/* Right: White Architectural Enquiry Form */}
            <SectionReveal className="lg:col-span-7" delay={0.08}>
              <div className="h-full border border-[#E2E8F0] bg-white p-7 sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-[#D4AF37]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1E3A8A]">
                    Online Enquiry
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-bold text-[#112240] sm:text-3xl">
                  Request a Consultation
                </h3>
                <p className="mt-2 mb-6 text-sm text-[#64748B]">
                  Select a practice area pill or choose from the dropdown below.
                </p>
                <EnquiryForm sourcePage="Homepage" />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </>
  );
}
