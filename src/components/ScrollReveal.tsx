"use client";

import React from "react";
import { SectionReveal } from "@/components/MotionPrimitives";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export default function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
}: ScrollRevealProps) {
  return (
    <SectionReveal delay={delayMs / 1000} className={className}>
      {children}
    </SectionReveal>
  );
}
