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
import EnquiryForm from "@/components/EnquiryForm";
import ServiceSearchBar from "@/components/ServiceSearchBar";
import PracticeAreasSection from "@/components/PracticeAreasSection";
import FaqSection from "@/components/FaqSection";
import {
  HeroItem,
  HeroImageReveal,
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
    scope: "Pvt Ltd • OPC • Startup India",
    href: "/private-limited-company/",
  },
  {
    icon: Store,
    title: "MSMEs & Local Enterprises",
    scope: "Udyam • Trade License • FSSAI",
    href: "/msme-udyam-registration/",
  },
  {
    icon: HeartHandshake,
    title: "NGOs & Non-Profits",
    scope: "Section 8 • Governance • Filings",
    href: "/section-8-company/",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce & Exporters",
    scope: "Trademark • GST • DGFT IEC",
    href: "/trademark-registration/",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. PREMIUM SPLIT-SCREEN HERO */}
      <section className="border-b border-[#E2DDD5] bg-[#F6F2EC]">
        <div className="mx-auto max-w-[1240px] px-4 pt-24 pb-14 sm:px-6 sm:pt-28 sm:pb-16 lg:px-8 lg:pt-32 lg:pb-22">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Editorial Composition */}
            <div className="lg:col-span-7">
              <HeroItem delay={0.04} yOffset={10}>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C6A477]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#722F43]">
                    WebNest Legal Solutions • Kolkata &amp; Pan-India
                  </span>
                </div>
              </HeroItem>

              <HeroItem delay={0.12} yOffset={16}>
                <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#24252B] sm:text-5xl lg:text-[56px]">
                  Clarity in Compliance.{" "}
                  <span className="text-[#722F43]">Confidence in Business.</span>
                </h1>
              </HeroItem>

              <HeroItem delay={0.2} yOffset={14}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#34343A] sm:text-lg">
                  Structured legal and compliance consultancy for company incorporation,
                  regulatory licensing, taxation, commercial drafting, and trademark
                  protection—so you can focus on building your enterprise.
                </p>
              </HeroItem>

              <HeroItem delay={0.28} yOffset={12}>
                <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                  <a
                    href="#our-services"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#722F43] px-7 py-3.5 text-[15px] font-semibold text-white transition-all duration-200 hover:bg-[#5A2434] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F2EC]"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>

                  <a
                    href="#contact-enquiry"
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#24252B]/35 bg-white px-7 py-3.5 text-[15px] font-semibold text-[#24252B] transition-all duration-200 hover:border-[#722F43] hover:text-[#722F43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24252B]"
                  >
                    <span>Talk to Our Team</span>
                  </a>
                </div>
              </HeroItem>

              <HeroItem delay={0.36} yOffset={10}>
                <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-[#E2DDD5] pt-5 text-xs text-[#77747A]">
                  <span className="flex items-center gap-2">
                    <Scale className="h-3.5 w-3.5 text-[#C6A477]" />
                    <span>Private Legal &amp; Compliance Consultancy</span>
                  </span>
                  <span>Kolkata Office &amp; Pan-India Online Desk</span>
                  <span>Upfront Fee Transparency</span>
                </div>
              </HeroItem>
            </div>

            {/* Right Framed Architectural Photography */}
            <div className="lg:col-span-5">
              <HeroImageReveal>
                <div className="relative pb-3.5 pr-3.5 sm:pb-4 sm:pr-4">
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 left-4 top-4 border border-[#C6A477]"
                  />
                  <div className="relative aspect-[4/4.5] w-full overflow-hidden border border-[#E2DDD5] bg-[#24252B] sm:aspect-[5/4.7] lg:aspect-[4/4.5]">
                    <Image
                      src="/images/hero-executive-office.jpg"
                      alt="Executive legal consultancy office interior with skyline boardroom"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-28 bg-[#1A1B20]/75 backdrop-blur-[1px]"
                    />
                    <div className="absolute inset-x-0 bottom-0 border-t border-[#C6A477]/45 px-5 py-4 text-white">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A477]">
                            Advisory Desk • Kolkata
                          </p>
                          <p className="mt-0.5 font-serif text-sm font-semibold text-white">
                            Incorporation, Tax, Drafting &amp; IP
                          </p>
                        </div>
                        <span className="h-6 w-[2px] bg-[#722F43]" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>
              </HeroImageReveal>
            </div>
          </div>

          {/* Searchable Service Directory Strip */}
          <HeroItem delay={0.42} yOffset={10}>
            <div className="mt-12">
              <ServiceSearchBar />
            </div>
          </HeroItem>
        </div>
      </section>

      {/* 2. SERVICES OVERVIEW (INTERACTIVE FILTER + ASYMMETRIC EDITORIAL LAYOUTS) */}
      <PracticeAreasSection />

      {/* 3. ABOUT WEBNEST */}
      <section
        id="about-webnest"
        className="border-y border-[#E2DDD5] bg-[#F6F2EC] py-20 lg:py-26"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <SectionReveal className="lg:col-span-6">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C6A477]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#722F43]">
                    About WebNest Legal Solutions
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-snug text-[#24252B] sm:text-4xl lg:text-[42px]">
                  Dependable Guidance for Every Statutory &amp; Brand Formalities Desk.
                </h2>
                <div className="mt-4 h-[2px] w-16 bg-[#C6A477]" />

                <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-[#34343A]">
                  <p>
                    WebNest Legal Solutions is a Kolkata-based private legal and business
                    compliance consultancy assisting entrepreneurs, startups, MSMEs, and
                    non-profit organizations with company registrations, trademark
                    services, taxation, documentation, and regulatory compliance.
                  </p>
                  <p className="text-[#77747A]">
                    We work closely with clients to clarify entity choices, organize
                    accurate paperwork before submission, disclose consultancy versus
                    statutory charges upfront, and coordinate filings smoothly from initial
                    enquiry to completion.
                  </p>
                </div>

                <div className="mt-6 flex items-start gap-3 border-l-2 border-[#722F43] bg-white p-4">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#722F43]" />
                  <p className="text-sm leading-relaxed text-[#34343A]">
                    <strong className="font-semibold text-[#24252B]">
                      Private Consultancy Disclosure:
                    </strong>{" "}
                    WebNest Legal Solutions is an independent private consultancy and is{" "}
                    <strong>not a government website</strong>. Fees collected are
                    consultancy fees for advisory, documentation, and filing assistance.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Link
                    href="/about-us/"
                    className="group inline-flex items-center gap-2 rounded-sm bg-[#722F43] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5A2434]"
                  >
                    <span>About Our Consultancy</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/contact/"
                    className="editorial-underline text-sm font-semibold text-[#24252B] transition-colors hover:text-[#722F43]"
                  >
                    Visit Contact Page
                  </Link>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.1} className="lg:col-span-6">
              <div className="relative pb-3.5 pl-3.5 sm:pb-4 sm:pl-4">
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-4 top-4 border border-[#C6A477]"
                />
                <div className="group relative aspect-[16/11] w-full overflow-hidden border border-[#E2DDD5] bg-[#24252B]">
                  <Image
                    src="/images/hero-signing-docs.jpg"
                    alt="Signing corporate registration and compliance documentation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE WEBNEST (CHARCOAL LUXURY EDITORIAL LEDGER) */}
      <section className="bg-[#24252B] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <SectionReveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C6A477]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A477]">
                    Why Choose WebNest
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-snug text-white sm:text-4xl">
                  Disciplined Execution. Transparent Advisory.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#D4D1CC]">
                  Built around methodical paperwork, clear fee communication, and
                  accessible human coordination across every stage of your business.
                </p>
                <div className="mt-7 h-px w-16 bg-[#C6A477]/60" />
              </div>
            </SectionReveal>

            <StaggerContainer className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#C6A477]/30 pt-8 sm:grid-cols-2 lg:col-span-8 lg:border-t-0 lg:pt-0">
              {WHY_WEBNEST_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <StaggerItem key={point.title}>
                    <div className="group h-full border-t border-[#C6A477]/25 pt-6 transition-colors duration-200 hover:border-[#C6A477]">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#C6A477]/35 bg-[#1A1B20] text-[#C6A477] transition-colors duration-200 group-hover:border-[#722F43] group-hover:bg-[#722F43] group-hover:text-white">
                          <Icon className="h-4 w-4" strokeWidth={1.6} />
                        </div>
                        <h3 className="font-serif text-xl font-semibold text-white">
                          {point.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#D4D1CC]">
                        {point.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS (EXACT FOUR-STEP HORIZONTAL / VERTICAL TIMELINE) */}
      <section className="border-b border-[#E2DDD5] bg-[#F6F2EC] py-20 lg:py-26">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C6A477]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#722F43]">
                    How It Works
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-3xl font-bold text-[#24252B] sm:text-4xl">
                  A Four-Step Process Built for Clarity
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#77747A]">
                From your initial requirement to final submission and delivery, every
                step follows a clear, documented path.
              </p>
            </div>
          </SectionReveal>

          {/* Desktop Horizontal Timeline */}
          <div className="relative mt-14 hidden lg:block">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-6 h-px bg-[#C6A477]/70"
            />
            <StaggerContainer className="grid grid-cols-4 gap-8" stagger={0.09}>
              {HOW_IT_WORKS_STEPS.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="group relative pt-14">
                    <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center border border-[#C6A477] bg-[#F6F2EC] font-serif text-xl font-bold text-[#722F43] transition-colors duration-200 group-hover:border-[#722F43] group-hover:bg-[#722F43] group-hover:text-white">
                      {item.step}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#24252B]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#77747A]">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Mobile & Tablet Vertical Timeline */}
          <div className="relative mt-10 space-y-8 border-l border-[#C6A477] pl-6 lg:hidden">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div key={item.step} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] top-1.5 h-3 w-3 rounded-full border border-[#722F43] bg-[#F6F2EC]"
                />
                <span className="font-serif text-2xl font-bold text-[#C6A477]">
                  {item.step}
                </span>
                <h3 className="mt-1 font-serif text-lg font-semibold text-[#24252B]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#77747A]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BUSINESS AND COMPLIANCE SUPPORT */}
      <section className="border-b border-[#E2DDD5] bg-[#F1F0EE] py-20 lg:py-26">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <SectionReveal className="lg:col-span-5">
              <div className="group relative aspect-[16/11] w-full overflow-hidden border border-[#C6A477]/60 bg-[#24252B]">
                <Image
                  src="/images/hero-law-scales.jpg"
                  alt="Brass scales of justice and legal library in a corporate advisory office"
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </SectionReveal>

            <SectionReveal delay={0.08} className="lg:col-span-7">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C6A477]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#722F43]">
                    Business &amp; Compliance Support
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-snug text-[#24252B] sm:text-4xl">
                  Coordinated Support Across Entities, Taxes &amp; Brand Protection.
                </h2>
                <p className="mt-4 text-[15.5px] leading-relaxed text-[#34343A]">
                  Operating a compliant business in India often requires navigating
                  multiple statutory portals—MCA incorporation filings, municipal and food
                  safety licenses, GST and income tax returns, and Trademark Registry
                  submissions.
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#77747A]">
                  WebNest Legal Solutions brings these workstreams under one structured
                  coordination desk, aligning CA/CS compliance, legal drafting, and IP
                  protection for every stage of growth.
                </p>
              </div>
            </SectionReveal>
          </div>

          {/* Client Segments */}
          <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CLIENT_NETWORK.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <Link
                    href={item.href}
                    className="group block h-full border border-[#E2DDD5] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6A477] hover:shadow-[0_12px_28px_rgba(36,37,43,0.06)]"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-[#722F43]" strokeWidth={1.6} />
                      <ArrowRight className="h-4 w-4 text-[#C6A477] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#722F43]" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-bold text-[#24252B]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-[#77747A]">
                      {item.scope}
                    </p>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Three Advisory Desks */}
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E2DDD5] pt-10 md:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-[#722F43]" />
              <div>
                <p className="text-sm font-semibold text-[#24252B]">
                  Corporate &amp; Tax Filing Desk
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#77747A]">
                  MCA incorporation, ROC formalities, GST registration, GST returns, and
                  income tax filing support.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Scale className="mt-0.5 h-5 w-5 shrink-0 text-[#722F43]" />
              <div>
                <p className="text-sm font-semibold text-[#24252B]">
                  Legal Drafting &amp; IP Advisory
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#77747A]">
                  Commercial agreements, legal notices, trademark examination replies,
                  oppositions, hearings, and copyright filings.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-[#722F43]" />
              <div>
                <p className="text-sm font-semibold text-[#24252B]">
                  Dedicated Client Coordination
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#77747A]">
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
      <section className="border-y border-[#C6A477]/30 bg-[#24252B] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C6A477]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A477]">
                    Start Your Consultation
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-3xl font-bold leading-snug text-white sm:text-4xl">
                  Ready to Register, File, or Protect Your Business?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#D4D1CC] sm:text-base">
                  Share your requirement for a structured checklist and transparent fee
                  estimate from our Kolkata consultancy desk.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact-enquiry"
                  className="group inline-flex items-center gap-2 rounded-sm bg-[#722F43] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#5A2434]"
                >
                  <span>Request a Consultation</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#C6A477]/50 bg-[#1A1B20] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#C6A477] hover:text-[#DFC39D]"
                >
                  <Phone className="h-4 w-4 text-[#C6A477]" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#C6A477] hover:text-[#DFC39D]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6A477]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 9. CONTACT SECTION */}
      <section id="contact-enquiry" className="bg-[#F6F2EC] py-20 lg:py-26">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Charcoal Verified Office Details + Map */}
            <SectionReveal className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between border border-[#C6A477]/40 bg-[#24252B] p-7 text-white sm:p-9">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="h-px w-6 bg-[#C6A477]" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6A477]">
                      Consultation Desk
                    </span>
                  </div>
                  <h2 className="mt-3 font-serif text-3xl font-bold text-white">
                    {SITE_INFO.brandName}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#D4D1CC]">
                    Connect directly with our Kolkata office or send your requirement for
                    prompt professional assistance.
                  </p>

                  <div className="mt-7 space-y-5 border-t border-[#C6A477]/25 pt-6">
                    <div className="flex items-start gap-3.5">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A477]" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C6A477]">
                          Phone
                        </p>
                        <a
                          href={SITE_INFO.phoneHref}
                          className="mt-0.5 inline-block text-base font-semibold text-white transition-colors hover:text-[#DFC39D]"
                        >
                          {SITE_INFO.phoneDisplay}
                        </a>
                        <p className="text-xs text-[#D4D1CC]/85">
                          {SITE_INFO.businessHours}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A477]" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C6A477]">
                          Email
                        </p>
                        <a
                          href={SITE_INFO.emailHref}
                          className="mt-0.5 inline-block text-sm font-medium text-white transition-colors hover:text-[#DFC39D]"
                        >
                          {SITE_INFO.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A477]" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C6A477]">
                          Website
                        </p>
                        <a
                          href={SITE_INFO.domain}
                          className="mt-0.5 inline-block text-sm font-medium text-white transition-colors hover:text-[#DFC39D]"
                        >
                          {SITE_INFO.domain}/
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A477]" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C6A477]">
                          Business Address
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#D4D1CC] sm:text-sm">
                          {SITE_INFO.address}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Embedded Office Map */}
                  <div className="mt-6 border border-[#C6A477]/30 bg-[#1A1B20]">
                    <div className="relative h-44 w-full bg-[#F1F0EE]">
                      <iframe
                        title="WebNest Legal Solutions — Tobacco House, Kolkata Office Map"
                        src={SITE_INFO.mapsEmbedUrl}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="relative z-10 h-full w-full border-0"
                      />
                    </div>
                    <div className="flex items-center justify-between px-3.5 py-2 text-xs text-[#D4D1CC]">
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
                </div>

                <div className="mt-6 border-t border-white/15 pt-5">
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#722F43] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5A2434]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#DFC39D]" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </SectionReveal>

            {/* Right: White Architectural Enquiry Form */}
            <SectionReveal className="lg:col-span-7" delay={0.08}>
              <div className="h-full border border-[#E2DDD5] bg-white p-7 sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-[#C6A477]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#722F43]">
                    Online Enquiry
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-bold text-[#24252B] sm:text-3xl">
                  Request a Consultation
                </h3>
                <p className="mt-2 mb-6 text-sm text-[#77747A]">
                  Share your details and select the required service below.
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
