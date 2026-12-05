import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  Building2,
  Users,
  Briefcase,
  Globe2,
  Info,
  ArrowRight,
} from "lucide-react";
import {
  HeroItem,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us | WebNest Legal Solutions",
  description:
    "Learn about WebNest Legal Solutions, a Kolkata-based private consultancy helping startups, MSMEs, NGOs, and e-commerce businesses simplify legal, tax, and IP compliance across India.",
  alternates: {
    canonical: "/about-us/",
  },
};

const CORE_OBJECTIVES = [
  {
    title: "Transparent Consultancy Guidance",
    description:
      "Providing structured legal and compliance consultancy with clear separation between advisory fees and statutory government charges.",
  },
  {
    title: "End-to-End Assistance",
    description:
      "Guiding founders and business owners through every stage—from initial consultation and document review to portal submission.",
  },
  {
    title: "Timely & Methodical Execution",
    description:
      "Treating every compliance deadline seriously while keeping clients informed at each milestone of the filing workflow.",
  },
  {
    title: "Dedicated Client Focus",
    description:
      "Listening carefully to your business structure so recommendations match your real operational requirements.",
  },
];

const CLIENT_SEGMENTS = [
  {
    icon: Building2,
    title: "Growing & Established Enterprises",
    description:
      "Supporting incorporated companies with statutory filings, tax compliance, and commercial drafting.",
  },
  {
    icon: Users,
    title: "Non-Governmental Organizations (NGOs)",
    description:
      "Assisting social-impact organizations with Section 8 incorporation, governance, and compliance documentation.",
  },
  {
    icon: Briefcase,
    title: "Local Businesses & Startups",
    description:
      "Helping emerging entrepreneurs in Kolkata and beyond navigate Udyam, Trade Licenses, FSSAI, and GST.",
  },
  {
    icon: Globe2,
    title: "E-Commerce Sellers Across India",
    description:
      "Assisting online marketplace sellers with Trademark Registration, GST compliance, and food licensing.",
  },
];

const TEAM_MEMBERS = [
  { name: "Bikram Ghosh", role: "Founder & Director" },
  { name: "Adv. Sutapa Das", role: "Senior Legal Consultant" },
  { name: "Arshad Ali", role: "Manager" },
];

export default function AboutUsPage() {
  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="border-b border-[#C6A477]/30 bg-[#24252B] pt-26 pb-16 text-white sm:pt-30 sm:pb-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <HeroItem delay={0.04} yOffset={10}>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C6A477]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A477]">
                About WebNest Legal Solutions
              </span>
            </div>
          </HeroItem>
          <HeroItem delay={0.12} yOffset={14}>
            <h1 className="mt-4 max-w-3xl font-serif text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Making Legal &amp; Business Compliance Simpler
            </h1>
          </HeroItem>
          <HeroItem delay={0.2} yOffset={12}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D4D1CC] sm:text-lg">
              Practical, accessible consultancy support for business registrations,
              taxation, legal documentation, and intellectual property protection across
              India.
            </p>
          </HeroItem>
        </div>
      </section>

      {/* Mission & Image Two-Column */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-6">
              <div className="relative pb-3.5 pr-3.5 sm:pb-4 sm:pr-4">
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 left-4 top-4 border border-[#C6A477]"
                />
                <div className="group relative aspect-[4/3] overflow-hidden border border-[#E2DDD5] bg-[#24252B]">
                  <Image
                    src="/images/about-consultancy.jpg"
                    alt="WebNest Legal Solutions advisors collaborating on business compliance"
                    fill
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.08} className="space-y-5 lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#C6A477]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#722F43]">
                  Our Purpose
                </span>
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#24252B] sm:text-4xl">
                Our Mission &amp; Promise
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#34343A]">
                At WebNest Legal Solutions, our mission is to deliver dependable,
                transparent legal and compliance assistance that empowers startups,
                professionals, and growing businesses to operate with confidence.
              </p>
              <p className="text-[15.5px] leading-relaxed text-[#77747A]">
                Understanding how overwhelming fragmented statutory portals and filing
                formalities can be for founders, we focus on making registrations, tax
                filings, commercial drafting, and IP protection clear, structured, and
                approachable.
              </p>

              <div className="border-l-2 border-[#722F43] bg-[#F6F2EC] p-4">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#722F43]" />
                  <p className="text-sm leading-relaxed text-[#34343A]">
                    <strong>Transparency Notice:</strong> WebNest Legal Solutions is an
                    independent private consultancy operating from Kolkata, West Bengal,
                    and is <strong>not a government website</strong>.
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Core Objectives */}
      <section className="border-y border-[#E2DDD5] bg-[#F6F2EC] py-16 lg:py-22">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#722F43]">
                Guiding Standards
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#24252B] sm:text-4xl">
                Our Core Objectives
              </h2>
              <p className="mt-3 text-base text-[#77747A]">
                Principles that shape how we handle every client enquiry and filing.
              </p>
            </div>
          </SectionReveal>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_OBJECTIVES.map((obj) => (
              <StaggerItem key={obj.title}>
                <div className="h-full border border-[#E2DDD5] bg-white p-6 transition-colors duration-200 hover:border-[#C6A477]">
                  <CheckCircle2 className="h-5 w-5 text-[#C6A477]" />
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#24252B]">
                    {obj.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#77747A]">
                    {obj.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Who We Assist */}
      <section className="bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#722F43]">
                Client Segments
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#24252B] sm:text-4xl">
                Who We Assist Across India
              </h2>
            </div>
          </SectionReveal>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {CLIENT_SEGMENTS.map((seg) => {
              const Icon = seg.icon;
              return (
                <StaggerItem key={seg.title}>
                  <div className="flex h-full items-start gap-4 border border-[#E2DDD5] bg-[#F6F2EC]/60 p-6 transition-colors hover:border-[#C6A477]">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#24252B] text-[#C6A477]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#24252B]">
                        {seg.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#77747A]">
                        {seg.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="border-t border-[#E2DDD5] bg-[#F6F2EC] py-16 lg:py-22">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#722F43]">
                Leadership
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#24252B] sm:text-4xl">
                Our Team
              </h2>
              <p className="mt-3 text-base text-[#77747A]">
                Dedicated legal and compliance professionals guiding your business
                requirements.
              </p>
            </div>
          </SectionReveal>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <StaggerItem key={member.name}>
                <div className="border border-[#E2DDD5] bg-white p-8 text-center transition-colors hover:border-[#C6A477]">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C6A477]/50 bg-[#24252B] font-serif text-xl font-bold text-[#C6A477]">
                    {member.name
                      .split(" ")
                      .filter((w) => !w.endsWith("."))
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-bold text-[#24252B]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#722F43]">
                    {member.role}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-12 text-center">
            <Link
              href="/contact/"
              className="group inline-flex items-center gap-2 rounded-sm bg-[#722F43] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5A2434]"
            >
              <span>Talk to Our Team</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
