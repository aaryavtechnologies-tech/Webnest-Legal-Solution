"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionReveal } from "@/components/MotionPrimitives";

interface PathwayNode {
  id: string;
  num: string;
  title: string;
  href: string;
  stages: {
    launch: boolean;
    license: boolean;
    tax: boolean;
    protect: boolean;
  };
  connectedIds: string[];
  note: string;
}

const PATHWAY_NODES: PathwayNode[] = [
  {
    id: "pvt-ltd",
    num: "01",
    title: "Private Limited Company",
    href: "/private-limited-company/",
    stages: { launch: true, license: false, tax: true, protect: true },
    connectedIds: ["startup-india", "gst-reg", "trademark", "website"],
    note: "Typically pairs with Startup India recognition, GSTIN setup, brand trademark filing, and corporate website launch.",
  },
  {
    id: "llp",
    num: "02",
    title: "LLP Registration",
    href: "/llp-registration/",
    stages: { launch: true, license: false, tax: true, protect: false },
    connectedIds: ["msme", "gst-reg", "drafting", "itr"],
    note: "Commonly connects with LLP agreement drafting, MSME Udyam registration, GST registration, and annual income tax filings.",
  },
  {
    id: "opc",
    num: "03",
    title: "One Person Company",
    href: "/one-person-company/",
    stages: { launch: true, license: false, tax: true, protect: true },
    connectedIds: ["msme", "gst-reg", "trademark", "website"],
    note: "Ideal solo-founder structure linking into MSME Udyam benefits, GST setup, trademark protection, and brand presence.",
  },
  {
    id: "fssai",
    num: "04",
    title: "FSSAI Registration",
    href: "/fssai-registration/",
    stages: { launch: false, license: true, tax: true, protect: true },
    connectedIds: ["trade-license", "gst-reg", "trademark", "msme"],
    note: "Food businesses combine FoSCoS licensing with local municipal Trade License, GST billing, and brand trademark protection.",
  },
  {
    id: "startup-india",
    num: "05",
    title: "Startup India (DPIIT)",
    href: "/startup-india-registration/",
    stages: { launch: true, license: true, tax: false, protect: true },
    connectedIds: ["pvt-ltd", "trademark", "drafting", "website"],
    note: "Builds directly on incorporated entities alongside IP filings, founder agreements, and a public brand website.",
  },
  {
    id: "trade-license",
    num: "06",
    title: "Trade License & MSME",
    href: "/trade-license/",
    stages: { launch: false, license: true, tax: true, protect: false },
    connectedIds: ["msme", "fssai", "gst-reg", "itr"],
    note: "Essential municipal compliance connecting with Udyam classification, food permits, GST registration, and tax returns.",
  },
  {
    id: "msme",
    num: "07",
    title: "MSME Udyam Registration",
    href: "/msme-udyam-registration/",
    stages: { launch: true, license: true, tax: false, protect: true },
    connectedIds: ["pvt-ltd", "llp", "trade-license", "trademark"],
    note: "Supports incorporated entities and local enterprises accessing MSME priority benefits and reduced IP government fees.",
  },
  {
    id: "gst-reg",
    num: "08",
    title: "GST Registration & Returns",
    href: "/gst-registration/",
    stages: { launch: false, license: false, tax: true, protect: false },
    connectedIds: ["pvt-ltd", "fssai", "itr", "drafting"],
    note: "Bridges initial incorporation and operational licensing into monthly/quarterly return compliance and vendor contracts.",
  },
  {
    id: "itr",
    num: "09",
    title: "Income Tax Return Filing",
    href: "/income-tax-return-filing-online/",
    stages: { launch: false, license: false, tax: true, protect: false },
    connectedIds: ["gst-reg", "llp", "trade-license", "drafting"],
    note: "Aligns annual direct tax reporting with GST turnover reconciliation and business agreements.",
  },
  {
    id: "drafting",
    num: "10",
    title: "Legal Drafting & Filing",
    href: "/drafting-and-filing/",
    stages: { launch: true, license: false, tax: true, protect: true },
    connectedIds: ["pvt-ltd", "llp", "trademark", "website"],
    note: "Protects operations through founder agreements, vendor contracts, NDAs, and website legal terms.",
  },
  {
    id: "trademark",
    num: "11",
    title: "Trademark & Copyright IP",
    href: "/trademark-registration/",
    stages: { launch: false, license: false, tax: false, protect: true },
    connectedIds: ["pvt-ltd", "fssai", "startup-india", "website"],
    note: "Secures brand names and logos across startups, food brands, e-commerce sellers, and digital storefronts.",
  },
  {
    id: "website",
    num: "12",
    title: "Create Your Website",
    href: "/create-your-website/",
    stages: { launch: true, license: false, tax: false, protect: true },
    connectedIds: ["pvt-ltd", "startup-india", "drafting", "trademark"],
    note: "Turns newly incorporated and trademarked businesses into credible online brands with proper policy pages.",
  },
];

const STAGE_COLUMNS: {
  key: keyof PathwayNode["stages"];
  label: string;
  sub: string;
}[] = [
  { key: "launch", label: "Launch", sub: "Entity" },
  { key: "license", label: "License", sub: "Permits" },
  { key: "tax", label: "Tax", sub: "Returns" },
  { key: "protect", label: "Protect", sub: "IP & Web" },
];

export default function ComplianceNetworkSection() {
  const [activeId, setActiveId] = useState<string>("trademark");

  const activeNode =
    PATHWAY_NODES.find((n) => n.id === activeId) || PATHWAY_NODES[0];
  const connectedSet = new Set(activeNode.connectedIds);
  const connectedNodes = PATHWAY_NODES.filter((n) => connectedSet.has(n.id));

  // Circle geometry for the 12-node SVG ring (viewBox 0 0 420 420)
  const cx = 210;
  const cy = 210;
  const radius = 152;
  const coords = PATHWAY_NODES.map((_, idx) => {
    const angle = (idx / PATHWAY_NODES.length) * Math.PI * 2 - Math.PI / 2;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    };
  });
  const activeIdx = PATHWAY_NODES.findIndex((n) => n.id === activeId);

  return (
    <section className="border-y border-[#1E3A8A]/40 bg-[#0A192F] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Top Split Typography Header */}
        <SectionReveal>
          <div className="grid grid-cols-1 items-end gap-6 border-b border-white/12 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#D4AF37]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5C76B]">
                  Compliance Architecture
                </span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-[42px]">
                Every Business Requirement, Connected Across Stages.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="max-w-xl text-sm leading-relaxed text-[#8892B0] sm:text-[15px]">
                Registrations rarely stand alone. Select any service below to inspect
                which lifecycle stages it anchors and which connected filings typically
                follow next.
              </p>
            </div>
          </div>
        </SectionReveal>

        {/* Two-Column Architectural Matrix + Interactive Constellation */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: 12-Row Dark Stage Matrix */}
          <SectionReveal className="lg:col-span-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-white">
                Lifecycle Coverage Matrix
              </h3>
              <p className="mt-1.5 text-sm text-[#8892B0]">
                Click or hover any practice row to trace its connected compliance
                pathway.
              </p>

              {/* Matrix Column Headers */}
              <div className="mt-7 grid grid-cols-[1fr_repeat(4,48px)] items-end gap-1 border-b border-white/15 pb-3 sm:grid-cols-[1fr_repeat(4,60px)]">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#8892B0]">
                  Service Pathway
                </span>
                {STAGE_COLUMNS.map((col) => (
                  <div key={col.key} className="text-center">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                      {col.label}
                    </span>
                    <span className="block text-[10px] text-[#8892B0]">
                      {col.sub}
                    </span>
                  </div>
                ))}
              </div>

              {/* Matrix Rows */}
              <div className="divide-y divide-white/8">
                {PATHWAY_NODES.map((node) => {
                  const isActive = node.id === activeId;
                  const isConnected = connectedSet.has(node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveId(node.id)}
                      onMouseEnter={() => setActiveId(node.id)}
                      className={`grid w-full grid-cols-[1fr_repeat(4,48px)] items-center gap-1 px-2 py-2.5 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] sm:grid-cols-[1fr_repeat(4,60px)] ${
                        isActive
                          ? "border-l-2 border-l-[#D4AF37] bg-[#1E3A8A]/30"
                          : isConnected
                            ? "bg-white/[0.04]"
                            : "hover:bg-white/[0.03]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5 pr-2">
                        <span
                          className={`w-6 shrink-0 font-serif text-xs font-semibold tabular-nums ${
                            isActive
                              ? "text-[#E5C76B]"
                              : isConnected
                                ? "text-[#D4AF37]"
                                : "text-[#8892B0]"
                          }`}
                        >
                          {node.num}
                        </span>
                        <span
                          className={`truncate text-[13.5px] ${
                            isActive
                              ? "font-semibold text-white"
                              : isConnected
                                ? "font-medium text-[#F8FAFC]"
                                : "text-[#8892B0]"
                          }`}
                        >
                          {node.title}
                        </span>
                      </span>

                      {STAGE_COLUMNS.map((col) => {
                        const covered = node.stages[col.key];
                        return (
                          <span
                            key={col.key}
                            className="flex items-center justify-center"
                          >
                            <span
                              className={`h-3 w-3 rounded-full border transition-all duration-200 ${
                                isActive && covered
                                  ? "scale-110 border-[#E5C76B] bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.75)]"
                                  : isActive && !covered
                                    ? "border-white/20 bg-transparent"
                                    : covered
                                      ? "border-white/55 bg-[#112240]"
                                      : "border-white/15 bg-transparent opacity-35"
                              }`}
                            />
                          </span>
                        );
                      })}
                    </button>
                  );
                })}
              </div>
            </div>
          </SectionReveal>

          {/* RIGHT: Dark Charcoal + Reddish-Pink Interactive Constellation */}
          <SectionReveal delay={0.08} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between border border-[#1E3A8A]/50 bg-[#112240] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:p-8">
              <div>
                <h3 className="font-serif text-xl font-bold text-white">
                  Connected Next Steps
                </h3>
                <p className="mt-1.5 text-sm text-[#8892B0]">
                  Each service links directly to related registrations, filings, and IP
                  protection.
                </p>

                {/* Interactive SVG Constellation */}
                <div className="mx-auto mt-6 max-w-[390px]">
                  <svg
                    viewBox="0 0 420 420"
                    className="h-auto w-full select-none"
                    role="img"
                    aria-label={`Compliance connections for ${activeNode.title}`}
                  >
                    {/* Subtle outer guide ring */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth={1}
                    />

                    {/* Mesh & Reddish-Pink Active Connection Chords */}
                    {coords.map((p1, i) =>
                      coords.slice(i + 1).map((p2, j) => {
                        const targetIdx = i + 1 + j;
                        const isHighlighted =
                          (i === activeIdx &&
                            connectedSet.has(PATHWAY_NODES[targetIdx].id)) ||
                          (targetIdx === activeIdx &&
                            connectedSet.has(PATHWAY_NODES[i].id));
                        return (
                          <line
                            key={`${i}-${targetIdx}`}
                            x1={p1.x}
                            y1={p1.y}
                            x2={p2.x}
                            y2={p2.y}
                            stroke={
                              isHighlighted
                                ? "#D4AF37"
                                : "rgba(255, 255, 255, 0.1)"
                            }
                            strokeOpacity={isHighlighted ? 0.92 : 1}
                            strokeWidth={isHighlighted ? 2.1 : 0.75}
                            className="transition-all duration-300"
                          />
                        );
                      })
                    )}

                    {/* Clean Dark Center Disc so Text Never Collides with Mesh Lines */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={64}
                      fill="#0A192F"
                      stroke="#1E3A8A"
                      strokeWidth={1.2}
                      strokeOpacity={0.65}
                    />
                    <text
                      x={cx}
                      y={cy - 10}
                      textAnchor="middle"
                      className="fill-[#E5C76B] font-serif text-[16px] font-bold"
                    >
                      {activeNode.num}
                    </text>
                    <text
                      x={cx}
                      y={cy + 12}
                      textAnchor="middle"
                      className="fill-white font-sans text-[10.5px] font-semibold"
                    >
                      {activeNode.title.length > 21
                        ? activeNode.title.slice(0, 19) + "â€¦"
                        : activeNode.title}
                    </text>

                    {/* 12 Circular Nodes */}
                    {PATHWAY_NODES.map((node, idx) => {
                      const pos = coords[idx];
                      const isActive = node.id === activeId;
                      const isConnected = connectedSet.has(node.id);
                      return (
                        <g
                          key={node.id}
                          onClick={() => setActiveId(node.id)}
                          onMouseEnter={() => setActiveId(node.id)}
                          className="cursor-pointer"
                        >
                          <circle
                            cx={pos.x}
                            cy={pos.y}
                            r={isActive ? 21 : isConnected ? 18 : 15}
                            fill={
                              isActive
                                ? "#1E3A8A"
                                : isConnected
                                  ? "#1E3A8A"
                                  : "#0A192F"
                            }
                            stroke={
                              isActive
                                ? "#F0D98C"
                                : isConnected
                                  ? "#D4AF37"
                                  : "rgba(255,255,255,0.28)"
                            }
                            strokeWidth={isActive ? 2.2 : isConnected ? 1.6 : 1.1}
                            className="transition-all duration-200"
                          />
                          <text
                            x={pos.x}
                            y={pos.y + 4}
                            textAnchor="middle"
                            className={`font-serif text-[11px] font-bold ${
                              isActive || isConnected
                                ? "fill-white"
                                : "fill-[#8892B0]"
                            }`}
                          >
                            {node.num}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Active Node Details & Direct Links */}
              <div className="mt-6 border-t border-white/12 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5C76B]">
                    Selected: {activeNode.num} â€¢ {activeNode.title}
                  </span>
                  <Link
                    href={activeNode.href}
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5C76B] transition-colors hover:text-white"
                  >
                    <span>Open Service Page</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[#8892B0]">
                  {activeNode.note}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {connectedNodes.map((conn) => (
                    <Link
                      key={conn.id}
                      href={conn.href}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1E3A8A]/70 bg-[#0A192F] px-3.5 py-1.5 text-xs font-medium text-white transition-all duration-150 hover:border-[#D4AF37] hover:bg-[#1E3A8A]/40"
                    >
                      <span className="font-serif font-semibold text-[#E5C76B]">
                        {conn.num}
                      </span>
                      <span>{conn.title}</span>
                      <ArrowRight className="h-3 w-3 text-[#E5C76B]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
