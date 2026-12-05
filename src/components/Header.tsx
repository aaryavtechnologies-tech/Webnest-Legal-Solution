"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { HEADER_NAV, SITE_INFO } from "@/data/site-config";

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdownState, setOpenDropdownState] = useState<{
    label: string;
    path: string;
  } | null>(null);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
      setIsScrolled(window.scrollY > 12);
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
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  const isGroupActive = (items?: { href: string }[]) => {
    if (!items) return false;
    return items.some((sub) => pathname === sub.href || pathname === sub.href.replace(/\/$/, ""));
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 ${
        isScrolled
          ? "border-b border-slate-200/90 shadow-[0_4px_20px_rgba(20,43,85,0.08)]"
          : "border-b border-slate-100"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Original WebNest Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24252B] focus-visible:ring-offset-2 rounded"
          aria-label={`${SITE_INFO.brandName} - Home`}
        >
          <Image
            src="/images/webnest-blue.png"
            alt={SITE_INFO.brandName}
            width={95}
            height={85}
            priority
            className="h-[58px] w-auto object-contain sm:h-[64px]"
          />
        </Link>

        {/* Right: Desktop Horizontal Navigation (Exact sequence & labels) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          {HEADER_NAV.map((item) => {
            if (item.hasDropdown && item.items) {
              const isOpen = openDropdown === item.label;
              const active = isGroupActive(item.items);

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`group inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24252B] ${
                      active || isOpen
                        ? "text-[#722F43]"
                        : "text-[#24252B] hover:text-[#722F43]"
                    }`}
                  >
                    <span className="relative py-0.5">
                      {item.label}
                      <span
                        className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#C6A477] transition-transform duration-200 ${
                          active || isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-[#24252B]/80 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#722F43]" : ""
                      }`}
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Smooth Dropdown Panel */}
                  <div
                    role="menu"
                    aria-label={item.label}
                    className={`absolute left-0 top-full pt-2 ${
                      isOpen
                        ? "pointer-events-auto visible translate-y-0 opacity-100 transition-all duration-150 ease-out"
                        : "pointer-events-none invisible translate-y-1 opacity-0"
                    }`}
                  >
                    <div className="w-[296px] overflow-hidden rounded-sm border border-[#E2DDD5] bg-white py-2 shadow-[0_14px_32px_rgba(36,37,43,0.1)]">
                      <div className="border-b border-[#E2DDD5] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6A477]">
                        {item.label}
                      </div>
                      <ul className="py-1">
                        {item.items.map((sub) => {
                          const subActive =
                            pathname === sub.href || pathname === sub.href.replace(/\/$/, "");
                          return (
                            <li key={sub.href} role="none">
                              <Link
                                href={sub.href}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                                className={`flex items-center justify-between px-4 py-2.5 text-[14px] font-medium transition-colors duration-150 ${
                                  subActive
                                    ? "bg-[#F6F2EC] text-[#722F43]"
                                    : "text-[#24252B] hover:bg-[#F6F2EC] hover:text-[#722F43]"
                                }`}
                              >
                                <span>{sub.label}</span>
                                <span
                                  className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                                    subActive ? "bg-[#C6A477] opacity-100" : "opacity-0"
                                  }`}
                                />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            }

            const linkActive =
              item.href &&
              (pathname === item.href || pathname === item.href.replace(/\/$/, ""));

            return (
              <Link
                key={item.label}
                href={item.href || "/"}
                className={`group relative rounded-md px-3 py-2 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24252B] ${
                  linkActive ? "text-[#722F43]" : "text-[#24252B] hover:text-[#722F43]"
                }`}
              >
                <span className="relative py-0.5">
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#C6A477] transition-transform duration-200 ${
                      linkActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E2DDD5] text-[#24252B] transition-colors hover:border-[#722F43] hover:text-[#722F43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24252B] lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`fixed inset-x-0 top-[76px] bottom-0 z-40 overflow-y-auto bg-white transition-all duration-250 lg:hidden ${
          mobileMenuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile Navigation" className="mx-auto max-w-lg px-5 py-5">
          <ul className="divide-y divide-slate-100">
            {HEADER_NAV.map((item) => {
              if (item.hasDropdown && item.items) {
                const expanded = mobileExpanded === item.label;
                return (
                  <li key={item.label} className="py-1">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() =>
                        setMobileExpanded(expanded ? null : item.label)
                      }
                      className="flex w-full items-center justify-between py-3 text-left text-[16px] font-semibold text-[#24252B]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#24252B] transition-transform duration-200 ${
                          expanded ? "rotate-180 text-[#C6A477]" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-200 ${
                        expanded ? "max-h-[480px] pb-3" : "max-h-0"
                      }`}
                    >
                      <ul className="space-y-1 border-l-2 border-[#C6A477]/60 pl-4">
                        {item.items.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block rounded-md px-2.5 py-2 text-[14.5px] font-medium ${
                                pathname === sub.href
                                  ? "bg-[#F6F2EC] text-[#722F43]"
                                  : "text-[#34343A] hover:bg-[#F6F2EC] hover:text-[#24252B]"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.label} className="py-1">
                  <Link
                    href={item.href || "/"}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-3 text-[16px] font-semibold ${
                      pathname === item.href
                        ? "text-[#722F43]"
                        : "text-[#24252B] hover:text-[#722F43]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
