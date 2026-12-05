"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Plus, Minus, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/site-config";
import { SectionReveal } from "@/components/MotionPrimitives";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Is WebNest Legal Solutions a government portal or a private consultancy?",
    answer:
      "WebNest Legal Solutions is an independent private legal, taxation, and compliance consultancy based in Kolkata, West Bengal. We are not a government-run website. Fees paid to us are consultancy fees for advisory, document preparation, and filing assistance, kept distinct from applicable statutory government charges.",
  },
  {
    question: "Can businesses outside Kolkata use WebNest Legal Solutions?",
    answer:
      "Yes. While our office is located at Tobacco House in Kolkata, we coordinate business registrations, FSSAI licensing, GST filings, income tax returns, legal drafting, and Trademark & IP services online for founders, MSMEs, NGOs, and companies across India.",
  },
  {
    question: "How do I know the total cost before starting a registration or filing?",
    answer:
      "During your initial consultation, our team reviews your business structure and service scope and shares an upfront breakdown separating our consultancy fee from statutory government fees, stamp duty, or portal charges before any filing work begins.",
  },
  {
    question: "What happens after I submit an enquiry on the website?",
    answer:
      "Once you submit the enquiry form, your request is recorded with a unique reference ID and routed to our consultancy desk. An advisor contacts you by phone, email, or WhatsApp to clarify your requirements and send a tailored document checklist.",
  },
  {
    question: "Do you help with both new registrations and ongoing compliance filings?",
    answer:
      "Yes. Alongside new registrations (Private Limited Company, LLP, OPC, Section 8, GST, FSSAI, IEC, Trademark), we assist with recurring compliance such as GST Return Filing, Income Tax Return Filing, FSSAI Renewal and Annual Returns, as well as Trademark Objections, Oppositions, and Hearings.",
  },
  {
    question: "Can you also build a website when registering my new business?",
    answer:
      "Yes. Through our Create Your Website service, we help startups and established businesses launch a clean, mobile-responsive, SEO-ready corporate website alongside their entity incorporation and brand protection filings.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <section id="faq" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Intro */}
          <SectionReveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#C6A477]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#722F43]">
                  Frequently Asked Questions
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-bold leading-snug text-[#24252B] sm:text-4xl">
                Clear Answers Before You Begin.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#77747A] sm:text-[15px]">
                Understand our consultancy workflow, fee transparency, documentation
                support, and pan-India filing coordination.
              </p>

              <div className="mt-8 border border-[#E2DDD5] bg-[#F6F2EC] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#722F43]">
                  Have a Specific Question?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#34343A]">
                  Speak directly with our Kolkata advisory desk during business hours or
                  send an online enquiry.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#24252B] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#722F43]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C6A477]" />
                    <span>Call {SITE_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href="#contact-enquiry"
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#722F43] underline-offset-4 hover:underline"
                  >
                    <span>Send an Online Enquiry</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Right Sophisticated Accordions */}
          <SectionReveal delay={0.08} className="lg:col-span-8">
            <div className="divide-y divide-[#E2DDD5] border-y border-[#E2DDD5]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${idx}`;
                const buttonId = `faq-button-${idx}`;

                return (
                  <div key={item.question} className="py-1">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#722F43]"
                      >
                        <span
                          className={`font-serif text-lg font-semibold leading-snug transition-colors sm:text-xl ${
                            isOpen
                              ? "text-[#722F43]"
                              : "text-[#24252B] group-hover:text-[#722F43]"
                          }`}
                        >
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border transition-colors duration-200 ${
                            isOpen
                              ? "border-[#722F43] bg-[#722F43] text-white"
                              : "border-[#E2DDD5] bg-[#F6F2EC]/60 text-[#24252B] group-hover:border-[#C6A477]"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={
                            prefersReduced
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={
                            prefersReduced
                              ? { opacity: 1 }
                              : { height: "auto", opacity: 1 }
                          }
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.28, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-10 text-[15px] leading-relaxed text-[#77747A]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
