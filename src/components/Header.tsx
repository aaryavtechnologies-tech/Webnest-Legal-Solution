"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Phone,
  MessageCircle,
  X,
} from "lucide-react";
import { HEADER_NAV, SITE_INFO } from "@/data/site-config";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [openDropdownState, setOpenDropdownState] = useState<{
    label: string;
    path: string;
  } | null>(null);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { scrollY } = useScroll();
  const sheenX = useTransform(scrollY, [0, 1800], ["-35%", "115%"]);

  const openDropdown =
    openDropdownState && openDropdownState.path === pathname
      ? openDropdownState.label
      : null;
  const mobileMenuOpen = mobileMenuPath === pathname;

  const setOpenDropdown = (label: string | null) => {
    setOpenDropdownState(label ? { label, path: pathname } : null);
  };

  const setMobileMenuOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setMobileMenuPath((prevPath) => {
      const currentlyOpen = prevPath === pathname;
      const nextOpen = typeof open === "function" ? open(currentlyOpen) : open;
      return nextOpen ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdownState(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdownState(null);
        setMobileMenuPath(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleMouseEnter = (label: string) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setHoveredNav(label);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    setHoveredNav(null);
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const isGroupActive = (items?: { href: string }[]) => {
    if (!items) return false;
    return items.some(
      (sub) => pathname === sub.href || pathname === sub.href.replace(/\/$/, "")
    );
  };

  const glassSurfaceClasses = isScrolled
    ? "bg-[#24252B]/70 border-white/22 shadow-[inset_0_1px_0_rgba(255,255,255,0.24),inset_0_-1px_0_rgba(198,164,119,0.2),0_14px_38px_rgba(20,21,26,0.28)] backdrop-blur-xl backdrop-saturate-150"
    : "bg-[#24252B]/84 border-[#C6A477]/32 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_10px_28px_rgba(20,21,26,0.18)] backdrop-blur-lg backdrop-saturate-125";

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 w-full px-3 pt-3 pb-2 sm:px-6 sm:pt-3.5 lg:px-8"
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3">
        {/* Left Floating Glass Pill: Original WebNest Logo */}
        <Link
          href="/"
          className={`pointer-events-auto relative flex shrink-0 items-center overflow-hidden rounded-full border px-4 py-1.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477] sm:px-5 ${glassSurfaceClasses}`}
          aria-label={`${SITE_INFO.brandName} - Home`}
        >
          {!prefersReduced && (
            <motion.span
              aria-hidden="true"
              style={{ x: sheenX }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/14 to-transparent"
            />
          )}
          <Image
            src="/images/webnest-white.png"
            alt={SITE_INFO.brandName}
            width={95}
            height={85}
            priority
            className="relative z-10 h-[44px] w-auto object-contain transition-transform duration-200 hover:scale-[1.02] sm:h-[48px]"
          />
        </Link>

        {/* Center/Right Floating Glass Pill: Desktop Horizontal Navigation (Exact sequence & labels preserved) */}
        <nav
          aria-label="Primary Navigation"
          onMouseLeave={() => setHoveredNav(null)}
          className={`pointer-events-auto relative hidden items-center gap-0.5 rounded-full border px-2 py-1.5 transition-all duration-300 lg:flex xl:gap-1 ${glassSurfaceClasses}`}
        >
          {/* Scroll-reactive glass reflection sweep across the nav pill */}
          {!prefersReduced && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
            >
              <motion.span
                style={{ x: sheenX }}
                className="block h-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/12 to-transparent"
              />
            </div>
          )}

          {HEADER_NAV.map((item) => {
            if (item.hasDropdown && item.items) {
              const isOpen = openDropdown === item.label;
              const active = isGroupActive(item.items);
              const highlighted = hoveredNav === item.label || isOpen || active;

              return (
                <div
                  key={item.label}
                  className="relative z-10"
                  onMouseEnter={() => handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477] xl:px-4 ${
                      highlighted
                        ? "text-white"
                        : "text-white/82 hover:text-white"
                    }`}
                  >
                    {highlighted && (
                      <motion.span
                        layoutId="glass-nav-active-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        aria-hidden="true"
                        className={`absolute inset-0 rounded-full border ${
                          active || isOpen
                            ? "border-[#C6A477]/50 bg-white/18 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                            : "border-white/18 bg-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                        }`}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    <ChevronDown
                      className={`relative z-10 h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 text-[#DFC39D]"
                          : active
                            ? "text-[#DFC39D]"
                            : "text-white/65"
                      }`}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Frosted Glass Dropdown Panel */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        role="menu"
                        aria-label={item.label}
                        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 5 }}
                        transition={{ duration: 0.18, ease: EASE }}
                        className="absolute left-0 top-full z-50 pt-3"
                      >
                        <div className="w-[310px] overflow-hidden rounded-2xl border border-white/18 bg-[#24252B]/90 py-2 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_22px_48px_rgba(16,17,22,0.38)] backdrop-blur-2xl backdrop-saturate-150">
                          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
                            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#C6A477]">
                              {item.label}
                            </span>
                            <span className="text-[10.5px] font-medium text-white/60">
                              {item.items.length} services
                            </span>
                          </div>
                          <ul className="py-1">
                            {item.items.map((sub) => {
                              const subActive =
                                pathname === sub.href ||
                                pathname === sub.href.replace(/\/$/, "");
                              return (
                                <li key={sub.href} role="none">
                                  <Link
                                    href={sub.href}
                                    role="menuitem"
                                    onClick={() => setOpenDropdown(null)}
                                    className={`group/item flex items-center justify-between px-4 py-2.5 text-[13.5px] font-medium transition-colors duration-150 ${
                                      subActive
                                        ? "bg-[#722F43]/75 text-white"
                                        : "text-white/88 hover:bg-white/10 hover:text-[#DFC39D]"
                                    }`}
                                  >
                                    <span>{sub.label}</span>
                                    <ArrowRight
                                      className={`h-3.5 w-3.5 transition-all duration-150 ${
                                        subActive
                                          ? "translate-x-0 text-[#DFC39D] opacity-100"
                                          : "-translate-x-1 text-[#C6A477] opacity-0 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                                      }`}
                                    />
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            const linkActive =
              item.href &&
              (pathname === item.href || pathname === item.href.replace(/\/$/, ""));
            const isContact = item.label === "Contact";
            const highlighted = hoveredNav === item.label || Boolean(linkActive);

            return (
              <div
                key={item.label}
                className="relative z-10"
                onMouseEnter={() => {
                  if (closeTimerRef.current) {
                    clearTimeout(closeTimerRef.current);
                    closeTimerRef.current = null;
                  }
                  setOpenDropdown(null);
                  setHoveredNav(item.label);
                }}
              >
                <Link
                  href={item.href || "/"}
                  className={`relative inline-flex items-center rounded-full px-3.5 py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477] xl:px-4 ${
                    isContact
                      ? linkActive
                        ? "bg-[#722F43] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                        : "bg-[#F6F2EC] text-[#24252B] font-semibold hover:bg-white"
                      : highlighted
                        ? "text-white"
                        : "text-white/82 hover:text-white"
                  }`}
                >
                  {!isContact && highlighted && (
                    <motion.span
                      layoutId="glass-nav-active-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      aria-hidden="true"
                      className={`absolute inset-0 rounded-full border ${
                        linkActive
                          ? "border-[#C6A477]/50 bg-white/18 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                          : "border-white/18 bg-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                      }`}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Mobile Floating Glass Menu Toggle Pill */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border text-white transition-all duration-200 hover:border-[#C6A477] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477] lg:hidden ${glassSurfaceClasses}`}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Frosted Glass Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="pointer-events-auto fixed inset-x-3 top-[78px] bottom-3 z-40 overflow-y-auto rounded-2xl border border-white/18 bg-[#24252B]/94 text-white shadow-[0_24px_54px_rgba(16,17,22,0.45)] backdrop-blur-2xl backdrop-saturate-150 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-lg px-5 py-6">
              <ul className="divide-y divide-white/10">
                {HEADER_NAV.map((item) => {
                  if (item.hasDropdown && item.items) {
                    const expanded = mobileExpanded === item.label;
                    return (
                      <li key={item.label} className="py-1.5">
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() =>
                            setMobileExpanded(expanded ? null : item.label)
                          }
                          className="flex w-full items-center justify-between py-3 text-left text-[16px] font-semibold text-white"
                        >
                          <span className={expanded ? "text-[#DFC39D]" : ""}>
                            {item.label}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-white/75 transition-transform duration-200 ${
                              expanded ? "rotate-180 text-[#DFC39D]" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.div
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
                              transition={{ duration: 0.22, ease: EASE }}
                              className="overflow-hidden"
                            >
                              <ul className="mb-3 space-y-1 border-l border-[#C6A477]/60 pl-4">
                                {item.items.map((sub) => {
                                  const subActive =
                                    pathname === sub.href ||
                                    pathname === sub.href.replace(/\/$/, "");
                                  return (
                                    <li key={sub.href}>
                                      <Link
                                        href={sub.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[14.5px] font-medium ${
                                          subActive
                                            ? "bg-[#722F43]/70 text-white"
                                            : "text-white/85 hover:bg-white/10 hover:text-[#DFC39D]"
                                        }`}
                                      >
                                        <span>{sub.label}</span>
                                        <ArrowRight className="h-3.5 w-3.5 text-[#C6A477]" />
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  }

                  const linkActive =
                    item.href &&
                    (pathname === item.href ||
                      pathname === item.href.replace(/\/$/, ""));

                  return (
                    <li key={item.label} className="py-1.5">
                      <Link
                        href={item.href || "/"}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block py-3 text-[16px] font-semibold ${
                          linkActive
                            ? "text-[#DFC39D]"
                            : "text-white hover:text-[#DFC39D]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Direct Mobile Contact Strip */}
              <div className="mt-7 space-y-3 border-t border-white/12 pt-6">
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#722F43] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5A2434]"
                >
                  <Phone className="h-4 w-4 text-[#DFC39D]" />
                  <span>Call {SITE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#C6A477]/50 bg-white/8 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/14"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6A477]" />
                  <span>WhatsApp Consultation</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
