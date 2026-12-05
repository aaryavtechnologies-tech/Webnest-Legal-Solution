import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  FileCheck2,
  Calculator,
  ShieldCheck,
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
import { SERVICE_CATEGORIES } from "@/data/services";
import { SITE_INFO } from "@/data/site-config";
import EnquiryForm from "@/components/EnquiryForm";
import ScrollReveal from "@/components/ScrollReveal";
import ServiceSearchBar from "@/components/ServiceSearchBar";

const CATEGORY_META = {
  "start-business": {
    num: "01",
    icon: Building2,
    image: "/images/about-consultancy.jpg",
    alt: "Advisors reviewing business incorporation and corporate registration documents",
  },
  "filing-drafting": {
    num: "02",
    icon: FileCheck2,
    image: "/images/service-filing-drafting.jpg",
    alt: "Commercial licensing and FSSAI food business compliance desk",
  },
  "tax-compliance": {
    num: "03",
    icon: Calculator,
    image: "/images/service-tax-compliance.jpg",
    alt: "GST registration, tax returns, and legal compliance workspace",
  },
  "trademark-ip": {
    num: "04",
    icon: ShieldCheck,
    image: "/images/service-trademark-ip.jpg",
    alt: "Intellectual property and trademark registration desk with legal volumes",
  },
};

const WHY_WEBNEST_POINTS = [
  {
    icon: Compass,
    title: "Professional Guidance",
    description:
      "Clear legal and compliance direction so you choose the right business structure, license, or filing pathway from the outset.",
  },
  {
    icon: ClipboardCheck,
    title: "Simplified Documentation",
    description:
      "Structured checklists and prepared forms remove guesswork across MCA, FSSAI, GST, and Trademark Registry submissions.",
  },
  {
    icon: IndianRupee,
    title: "Transparent Consultancy Fees",
    description:
      "Upfront separation between our consultancy fee and applicable statutory government charges before any work begins.",
  },
  {
    icon: Headphones,
    title: "Dedicated Customer Support",
    description:
      "Direct access to our Kolkata desk by phone, email, and WhatsApp whenever you have questions on requirements or progress.",
  },
  {
    icon: Laptop,
    title: "Convenient Online Assistance",
    description:
      "Share documentation digitally and coordinate registrations or periodic filings from anywhere in India without office queues.",
  },
  {
    icon: Layers,
    title: "Business Compliance Support",
    description:
      "Ongoing coordination across entity incorporation, annual returns, tax filings, and brand protection as your enterprise grows.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Tell Us What You Need",
    description:
      "Share your business registration, licensing, tax, or trademark requirement via our enquiry form, phone, or WhatsApp.",
  },
  {
    step: "02",
    title: "Receive Professional Guidance",
    description:
      "An advisor reviews your scope, clarifies statutory eligibility and total fee estimates, and shares an exact document checklist.",
  },
  {
    step: "03",
    title: "Documentation and Processing",
    description:
      "We draft, verify, and submit your applications, agreements, or returns accurately with the relevant authorities.",
  },
  {
    step: "04",
    title: "Updates and Assistance",
    description:
      "Receive timely milestone updates, final registration certificates or acknowledgments, and support for ongoing compliance.",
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
    scope: "Section 8 • 12A & 80G",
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
  const [catStart, catFiling, catTax, catTrademark] = SERVICE_CATEGORIES;

  return (
    <>
      {/* PHASE 5 – SIGNATURE HERO DESIGN (55/45 EDITORIAL SPLIT ON WARM CREAM) */}
      <section className="border-b border-[#E2DDD5] bg-[#F6F2EC]">
        <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* LEFT 55% (7 cols) */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#C6A477]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#722F43]">
                  WebNest Legal Solutions
                </span>
              </div>

              <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.09] tracking-tight text-[#24252B] sm:text-5xl lg:text-[56px]">
                Clarity in Compliance.{" "}
                <span className="text-[#722F43]">Confidence in Business.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#34343A] sm:text-lg">
                Professional assistance for business registrations, taxation, legal
                documentation and intellectual property services. We simplify the
                formalities so you can focus on building your business.
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#our-services"
                  className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#722F43] px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#5A2434] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F2EC]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#contact-enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#24252B]/35 bg-white px-7 py-3.5 text-[15px] font-semibold text-[#24252B] transition-colors duration-200 hover:border-[#722F43] hover:text-[#722F43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24252B]"
                >
                  <span>Speak With Our Team</span>
                </a>
              </div>

              {/* Subtle Editorial Footnote */}
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-[#E2DDD5] pt-5 text-xs text-[#77747A]">
                <span className="flex items-center gap-2">
                  <Scale className="h-3.5 w-3.5 text-[#C6A477]" />
                  <span>Kolkata &amp; Pan-India Consultancy</span>
                </span>
                <span>Private Legal &amp; Compliance Advisory</span>
                <span>Transparent Fee Structure</span>
              </div>
            </div>

            {/* RIGHT 45% (5 cols) – ONE LARGE CINEMATIC PHOTOGRAPH WITH CHAMPAGNE FRAME */}
            <div className="lg:col-span-5">
              <div className="relative pb-3 pr-3 sm:pb-4 sm:pr-4">
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 left-4 top-4 border border-[#C6A477]"
                />
                <div className="relative aspect-[4/4.6] w-full overflow-hidden border border-[#E2DDD5] bg-[#24252B] sm:aspect-[5/4.8] lg:aspect-[4/4.6]">
                  <Image
                    src="/images/hero-executive-office.jpg"
                    alt="Executive legal consultancy office interior with skyline boardroom"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Editorial Service Search Strip */}
          <div className="mt-12">
            <ServiceSearchBar />
          </div>
        </div>
      </section>

      {/* PHASE 6 – SERVICE DISCOVERY EXPERIENCE (ASYMMETRIC EDITORIAL ARCHITECTURE) */}
      <section id="our-services" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#E2DDD5] pb-10 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C6A477]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#722F43]">
                    Practice Areas
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#24252B] sm:text-4xl lg:text-[42px]">
                  Expert Assistance. Every Step of Your Business Journey.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#77747A]">
                Select a practice area or individual service to review scope, required
                documents, and consultancy packages.
              </p>
            </div>
          </ScrollReveal>

          {/* 01. START BUSINESS – HORIZONTAL 12-COL EDITORIAL FEATURE */}
          <ScrollReveal className="mt-14">
            <div className="grid grid-cols-1 items-center gap-10 border-b border-[#E2DDD5] pb-16 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="group relative aspect-[16/10] w-full overflow-hidden border border-[#E2DDD5] bg-[#24252B]">
                  <Image
                    src={CATEGORY_META["start-business"].image}
                    alt={CATEGORY_META["start-business"].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-4xl font-bold text-[#C6A477]">01.</span>
                  <h3 className="font-serif text-2xl font-bold uppercase tracking-wide text-[#24252B] sm:text-3xl">
                    {catStart.title}
                  </h3>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-[#77747A]">
                  {catStart.shortDescription}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-x-6 border-t border-[#E2DDD5] sm:grid-cols-2">
                  {catStart.services.map((svc) => (
                    <li key={svc.href} className="border-b border-[#F1F0EE]">
                      <Link
                        href={svc.href}
                        className="group/link flex items-center justify-between py-3 text-sm font-medium text-[#34343A] transition-colors hover:text-[#722F43]"
                      >
                        <span>{svc.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#C6A477] transition-transform group-hover/link:translate-x-1 group-hover/link:text-[#722F43]" />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    href={catStart.anchorSlug}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#722F43] underline-offset-4 hover:underline"
                  >
                    <span>Explore Start Business Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* 02. FILING & DRAFTING + 03. TAX & COMPLIANCE – ASYMMETRIC 55/45 SPLIT */}
          <div className="grid grid-cols-1 gap-12 border-b border-[#E2DDD5] py-16 lg:grid-cols-12 lg:gap-0">
            {/* 02. FILING & DRAFTING (7 cols) */}
            <ScrollReveal className="lg:col-span-7 lg:border-r lg:border-[#E2DDD5] lg:pr-12">
              <div>
                <div className="group relative aspect-[16/9] w-full overflow-hidden border border-[#E2DDD5] bg-[#24252B]">
                  <Image
                    src={CATEGORY_META["filing-drafting"].image}
                    alt={CATEGORY_META["filing-drafting"].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-7 flex items-baseline gap-4">
                  <span className="font-serif text-4xl font-bold text-[#C6A477]">02.</span>
                  <h3 className="font-serif text-2xl font-bold uppercase tracking-wide text-[#24252B] sm:text-3xl">
                    {catFiling.title}
                  </h3>
                </div>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#77747A]">
                  {catFiling.shortDescription}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-x-6 border-t border-[#E2DDD5] sm:grid-cols-2">
                  {catFiling.services.map((svc) => (
                    <li key={svc.href} className="border-b border-[#F1F0EE]">
                      <Link
                        href={svc.href}
                        className="group/link flex items-center justify-between py-3 text-sm font-medium text-[#34343A] transition-colors hover:text-[#722F43]"
                      >
                        <span>{svc.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#C6A477] transition-transform group-hover/link:translate-x-1 group-hover/link:text-[#722F43]" />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    href={catFiling.anchorSlug}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#722F43] underline-offset-4 hover:underline"
                  >
                    <span>Explore Filing &amp; Drafting Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* 03. TAX & COMPLIANCE (5 cols, subtle editorial offset) */}
            <ScrollReveal delayMs={90} className="lg:col-span-5 lg:pl-12 lg:pt-10">
              <div>
                <div className="group relative aspect-[4/3] w-full overflow-hidden border border-[#E2DDD5] bg-[#24252B]">
                  <Image
                    src={CATEGORY_META["tax-compliance"].image}
                    alt={CATEGORY_META["tax-compliance"].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-7 flex items-baseline gap-4">
                  <span className="font-serif text-4xl font-bold text-[#C6A477]">03.</span>
                  <h3 className="font-serif text-2xl font-bold uppercase tracking-wide text-[#24252B] sm:text-3xl">
                    {catTax.title}
                  </h3>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-[#77747A]">
                  {catTax.shortDescription}
                </p>

                <ul className="mt-6 border-t border-[#E2DDD5]">
                  {catTax.services.map((svc) => (
                    <li key={svc.href} className="border-b border-[#F1F0EE]">
                      <Link
                        href={svc.href}
                        className="group/link flex items-center justify-between py-3 text-sm font-medium text-[#34343A] transition-colors hover:text-[#722F43]"
                      >
                        <span>{svc.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#C6A477] transition-transform group-hover/link:translate-x-1 group-hover/link:text-[#722F43]" />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    href={catTax.anchorSlug}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#722F43] underline-offset-4 hover:underline"
                  >
                    <span>Explore Tax &amp; Compliance Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* 04. TRADEMARK & IP – REVERSED HORIZONTAL 12-COL EDITORIAL FEATURE */}
          <ScrollReveal className="pt-16">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-4xl font-bold text-[#C6A477]">04.</span>
                  <h3 className="font-serif text-2xl font-bold uppercase tracking-wide text-[#24252B] sm:text-3xl">
                    {catTrademark.title}
                  </h3>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-[#77747A]">
                  {catTrademark.shortDescription}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-x-6 border-t border-[#E2DDD5] sm:grid-cols-2">
                  {catTrademark.services.map((svc) => (
                    <li key={svc.href} className="border-b border-[#F1F0EE]">
                      <Link
                        href={svc.href}
                        className="group/link flex items-center justify-between py-3 text-sm font-medium text-[#34343A] transition-colors hover:text-[#722F43]"
                      >
                        <span>{svc.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#C6A477] transition-transform group-hover/link:translate-x-1 group-hover/link:text-[#722F43]" />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    href={catTrademark.anchorSlug}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#722F43] underline-offset-4 hover:underline"
                  >
                    <span>Explore Trademark &amp; IP Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-6">
                <div className="group relative aspect-[16/10] w-full overflow-hidden border border-[#E2DDD5] bg-[#24252B]">
                  <Image
                    src={CATEGORY_META["trademark-ip"].image}
                    alt={CATEGORY_META["trademark-ip"].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Compact Editorial Band for Create Your Website */}
          <ScrollReveal className="mt-16">
            <div className="grid grid-cols-1 items-center border border-[#E2DDD5] bg-[#F6F2EC] lg:grid-cols-12">
              <div className="p-8 sm:p-10 lg:col-span-7">
                <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#722F43]">
                  <Globe className="h-3.5 w-3.5 text-[#C6A477]" />
                  <span>Digital Brand Setup</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-bold text-[#24252B] sm:text-3xl">
                  Create Your Website With WebNest Legal Solutions
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#77747A] sm:text-[15px]">
                  Establish a cohesive, mobile-friendly business website alongside your
                  company incorporation and trademark filings.
                </p>
                <div className="mt-6">
                  <Link
                    href="/create-your-website/"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#722F43] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5A2434]"
                  >
                    <span>Explore Website Creation</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="relative h-56 w-full border-t border-[#E2DDD5] lg:col-span-5 lg:h-full lg:min-h-[250px] lg:border-l lg:border-t-0">
                <Image
                  src="/images/service-website-design.jpg"
                  alt="Modern corporate website design workspace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* PHASE 7 – PREMIUM VISUAL STORYTELLING */}
      <section className="border-y border-[#E2DDD5] bg-[#F1F0EE] py-20 lg:py-26">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-6">
              <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#C6A477]/60 bg-[#24252B]">
                <Image
                  src="/images/hero-law-scales.jpg"
                  alt="Brass scales of justice and legal library in a corporate advisory office"
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={90} className="lg:col-span-6">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C6A477]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#722F43]">
                    Structured Advisory
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-snug text-[#24252B] sm:text-4xl lg:text-[42px]">
                  Business Formalities Shouldn&apos;t Hold You Back.
                </h2>
                <div className="mt-5 space-y-4 text-[15.5px] leading-relaxed text-[#34343A]">
                  <p>
                    Launching or scaling an enterprise in India involves coordinating across
                    multiple statutory portals—MCA incorporation filings, municipal and food
                    safety permits, GST and direct tax compliance, and intellectual property
                    registrations.
                  </p>
                  <p className="text-[#77747A]">
                    WebNest Legal Solutions brings these requirements into a disciplined,
                    guided workflow. From verifying founder documents before submission to
                    drafting tailored examination responses, our team keeps every filing
                    organized and transparent.
                  </p>
                </div>
                <div className="mt-8 border-t border-[#E2DDD5] pt-6">
                  <a
                    href="#contact-enquiry"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#722F43] underline-offset-4 hover:underline"
                  >
                    <span>Discuss Your Compliance Requirement</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* PHASE 8 – WHY WEBNEST (CHARCOAL EDITORIAL LEDGER, NO GENERIC CARDS) */}
      <section className="bg-[#24252B] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <ScrollReveal className="lg:col-span-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C6A477]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A477]">
                    Why WebNest
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-snug text-white sm:text-4xl">
                  Professional Support. A Simpler Process.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Built on methodical documentation, clear fee disclosures, and responsive
                  human communication across every business stage.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#C6A477]/30 pt-8 sm:grid-cols-2 lg:col-span-8 lg:border-t-0 lg:pt-0">
              {WHY_WEBNEST_POINTS.map((point, idx) => {
                const Icon = point.icon;
                return (
                  <ScrollReveal key={point.title} delayMs={idx * 50}>
                    <div className="border-t border-[#C6A477]/25 pt-6">
                      <div className="flex items-center gap-3">
                        <Icon
                          className="h-5 w-5 shrink-0 text-[#C6A477]"
                          strokeWidth={1.5}
                        />
                        <h3 className="font-serif text-xl font-semibold text-white">
                          {point.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {point.description}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 9 – HOW IT WORKS (WARM CREAM HORIZONTAL TIMELINE) */}
      <section className="border-b border-[#E2DDD5] bg-[#F6F2EC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#C6A477]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#722F43]">
                  How It Works
                </span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-bold text-[#24252B] sm:text-4xl">
                Four Clear Steps From Enquiry to Completion
              </h2>
            </div>
          </ScrollReveal>

          {/* Desktop Horizontal Timeline */}
          <div className="relative mt-14 hidden lg:block">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-6 h-px bg-[#C6A477]/65"
            />
            <div className="grid grid-cols-4 gap-8">
              {HOW_IT_WORKS_STEPS.map((item, idx) => (
                <ScrollReveal key={item.step} delayMs={idx * 70}>
                  <div className="relative pt-12">
                    <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center border border-[#C6A477] bg-[#F6F2EC] font-serif text-xl font-bold text-[#722F43]">
                      {item.step}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#24252B]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#77747A]">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Mobile Vertical Timeline */}
          <div className="relative mt-10 space-y-8 border-l border-[#C6A477] pl-6 lg:hidden">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div key={item.step} className="relative">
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

      {/* PHASE 10 – ABOUT WEBNEST (WHITE TWO-COLUMN EDITORIAL) */}
      <section className="bg-white py-20 lg:py-26">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-6">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C6A477]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#722F43]">
                    About WebNest
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-snug text-[#24252B] sm:text-4xl lg:text-[42px]">
                  Making Business Compliance Easier to Navigate.
                </h2>
                <div className="mt-4 h-[2px] w-16 bg-[#C6A477]" />

                <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-[#34343A]">
                  <p>
                    WebNest Legal Solutions is an independent private consultancy based in
                    Kolkata, providing structured assistance across company registrations,
                    taxation filings, legal drafting, and intellectual property protection.
                  </p>
                  <p className="text-[#77747A]">
                    Our team works directly with founders, MSMEs, non-profits, and e-commerce
                    businesses to prepare accurate paperwork, clarify fee expectations upfront,
                    and track every statutory submission from consultation to delivery.
                  </p>
                </div>

                <div className="mt-6 flex items-start gap-3 border-l-2 border-[#722F43] bg-[#F6F2EC] p-4">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#722F43]" />
                  <p className="text-sm leading-relaxed text-[#34343A]">
                    <strong className="font-semibold text-[#24252B]">
                      Private Consultancy Disclosure:
                    </strong>{" "}
                    WebNest Legal Solutions is a private consultancy firm and is{" "}
                    <strong>not a government website</strong>. Fees collected are consultancy
                    fees for advisory, documentation, and filing assistance.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Link
                    href="/about-us/"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#722F43] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5A2434]"
                  >
                    <span>About Our Consultancy</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact/"
                    className="text-sm font-semibold text-[#24252B] underline-offset-4 hover:text-[#722F43] hover:underline"
                  >
                    Visit Contact Page
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100} className="lg:col-span-6">
              <div className="relative pb-3 pl-3 sm:pb-4 sm:pl-4">
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-4 top-4 border border-[#C6A477]"
                />
                <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#E2DDD5] bg-[#24252B]">
                  <Image
                    src="/images/hero-signing-docs.jpg"
                    alt="Signing corporate registration and compliance documentation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* TRUSTED CLIENT & ADVISORY NETWORK (CLEAN EDITORIAL STRIP) */}
      <section
        id="trusted-partners"
        className="border-y border-[#E2DDD5] bg-[#F1F0EE] py-18 lg:py-20"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD5] pb-8 md:flex-row md:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C6A477]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#722F43]">
                    Client &amp; Advisory Ecosystem
                  </span>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-bold text-[#24252B] sm:text-3xl">
                  Trusted Partners Across Sectors &amp; Disciplines
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#77747A]">
                Coordinating CA, CS, Advocate, and Trademark specialists for founders,
                MSMEs, NGOs, and online businesses across India.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CLIENT_NETWORK.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group block border-t border-[#C6A477]/50 pt-5 transition-colors hover:border-[#722F43]"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#722F43]" strokeWidth={1.6} />
                    <ArrowRight className="h-4 w-4 text-[#C6A477] transition-transform group-hover:translate-x-1 group-hover:text-[#722F43]" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-[#24252B]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#77747A]">
                    {item.scope}
                  </p>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E2DDD5] pt-8 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-[#722F43]" />
              <div>
                <p className="text-sm font-semibold text-[#24252B]">
                  CA &amp; CS Compliance Desk
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#77747A]">
                  MCA incorporation, annual ROC filings, GST, and income tax returns.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Scale className="mt-0.5 h-4 w-4 shrink-0 text-[#722F43]" />
              <div>
                <p className="text-sm font-semibold text-[#24252B]">
                  Senior Legal &amp; IP Counsel
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#77747A]">
                  Commercial drafting, trademark examination replies, oppositions, and hearings.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-[#722F43]" />
              <div>
                <p className="text-sm font-semibold text-[#24252B]">
                  Dedicated Coordination Desk
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#77747A]">
                  Document checklists, client updates, and online assistance from Kolkata.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 11 – CONTACT EXPERIENCE (TWO-COLUMN CONSULTATION) */}
      <section id="contact-enquiry" className="bg-[#F6F2EC] py-20 lg:py-26">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* LEFT: Charcoal Consultation Details + Map */}
            <ScrollReveal className="lg:col-span-5">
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
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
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
                          className="mt-0.5 inline-block text-base font-semibold text-white hover:text-[#DFC39D]"
                        >
                          {SITE_INFO.phoneDisplay}
                        </a>
                        <p className="text-xs text-slate-300">{SITE_INFO.businessHours}</p>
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
                          className="mt-0.5 inline-block text-sm font-medium text-white hover:text-[#DFC39D]"
                        >
                          {SITE_INFO.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A477]" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C6A477]">
                          Business Address
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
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
                        referrerPolicy="no-referrer-when-downgrade"
                        className="relative z-10 h-full w-full border-0"
                      />
                    </div>
                    <div className="flex items-center justify-between px-3.5 py-2 text-xs text-slate-300">
                      <span>Tobacco House, Kolkata 700001</span>
                      <a
                        href={SITE_INFO.mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#DFC39D] hover:text-white"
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
            </ScrollReveal>

            {/* RIGHT: White Architectural Enquiry Form */}
            <ScrollReveal className="lg:col-span-7" delayMs={90}>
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
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
