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
    title: "Budget-Friendly Professional Guidance",
    description:
      "Providing structured legal and compliance consultancy at transparent, accessible fees without compromising accuracy.",
  },
  {
    title: "End-to-End Assistance",
    description:
      "Guiding founders and business owners through every stage—from initial consultation and document review to portal filing.",
  },
  {
    title: "Timely & Methodical Execution",
    description:
      "Treating every compliance deadline seriously while keeping clients informed at each step of the filing workflow.",
  },
  {
    title: "Dedicated Client Focus",
    description:
      "Listening carefully to your business structure so recommendations match your real operational needs.",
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
      "Assisting social-impact organizations with Section 8 incorporation, 12A, and 80G documentation.",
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
      <section className="bg-[#24252B] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A477]">
            About WebNest Legal Solutions
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Making Legal &amp; Business Compliance Simpler
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Practical, accessible consultancy support for business registrations, taxation,
            legal documentation, and intellectual property protection across India.
          </p>
        </div>
      </section>

      {/* Mission & Image Two-Column */}
      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#E2DDD5] shadow-lg">
                <Image
                  src="/images/about-consultancy.jpg"
                  alt="WebNest Legal Solutions advisors collaborating on business compliance"
                  width={1200}
                  height={900}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-serif text-3xl font-bold text-[#24252B]">
                Our Mission &amp; Promise
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#77747A]">
                At WebNest Legal Solutions, our mission is to deliver dependable,
                budget-friendly legal and compliance assistance that empowers startups,
                professionals, and growing businesses to operate with confidence.
              </p>
              <p className="text-[15.5px] leading-relaxed text-[#77747A]">
                Founded by a team with practical backgrounds across business operations and
                compliance, we saw how overwhelming fragmented regulatory processes can be for
                founders. We focus on making registrations, tax filings, and IP protection
                clear, structured, and approachable.
              </p>

              <div className="rounded-sm border border-[#24252B]/15 bg-[#F6F2EC] p-4">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#722F43]" />
                  <p className="text-sm leading-relaxed text-[#34343A]">
                    <strong>Transparency Notice:</strong> WebNest Legal Solutions is an
                    independent private consultancy operating from Kolkata, West Bengal, and
                    is <strong>not a government website</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Objectives */}
      <section className="bg-[#F6F2EC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold text-[#24252B]">
              Our Core Objectives
            </h2>
            <p className="mt-3 text-base text-[#77747A]">
              Guiding principles that shape how we serve every client enquiry.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_OBJECTIVES.map((obj) => (
              <div
                key={obj.title}
                className="rounded-sm border border-[#E2DDD5] bg-white p-6 shadow-sm"
              >
                <CheckCircle2 className="h-6 w-6 text-[#C6A477]" />
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#24252B]">
                  {obj.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77747A]">
                  {obj.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Assist */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold text-[#24252B]">
              Who We Assist Across India
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {CLIENT_SEGMENTS.map((seg) => {
              const Icon = seg.icon;
              return (
                <div
                  key={seg.title}
                  className="flex items-start gap-4 rounded-sm border border-[#E2DDD5] bg-[#F6F2EC]/60 p-6"
                >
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
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="bg-[#F6F2EC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold text-[#24252B]">Our Team</h2>
            <p className="mt-3 text-base text-[#77747A]">
              Dedicated legal and compliance professionals guiding your business requirements.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="rounded-sm border border-[#E2DDD5] bg-white p-7 text-center shadow-sm"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#24252B] font-serif text-xl font-bold text-[#C6A477]">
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
                <p className="mt-1 text-sm font-medium text-[#722F43]">{member.role}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-sm bg-[#24252B] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#722F43]"
            >
              <span>Talk to Our Team</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
