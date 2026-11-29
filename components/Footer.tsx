"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";
import Logo from "@/components/Logo";
import { FiArrowUpRight, FiArrowUp } from "react-icons/fi";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="border-t border-white/10 bg-[#050703] text-brand-text pt-10 sm:pt-20 pb-5 sm:pb-12 relative overflow-hidden"
    >
      {/* Subtle top ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div
          data-anim-stagger="fade-up"
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-16 pb-6 sm:pb-16 border-b border-white/10"
        >
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col items-start">
            <Link href="/" className="mb-6 inline-block focus:outline-none" aria-label="CodeNest">
              <Logo height={42} />
            </Link>

            <p className="text-base sm:text-lg text-brand-tagline font-normal tracking-tight mb-4 max-w-sm">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>

            <p className="text-sm text-brand-muted leading-relaxed max-w-sm mb-6">
              Independent creative technology serving ambitious businesses across India and the United Arab Emirates. Dedicated to modern Next.js architecture, bespoke design, and digital commerce.
            </p>

            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.04] text-xs font-mono text-white/80 whitespace-normal max-w-full">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shrink-0" />
              <span>Available for Q1 / Q2 Projects</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 flex flex-col">
            <h4 className="text-xs font-mono uppercase tracking-wider text-brand-muted mb-4">
              Navigation
            </h4>
            <ul className="space-y-1 sm:space-y-2.5">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-text/80 hover:text-white transition-colors inline-flex items-center gap-1 group py-1.5 min-h-[44px]"
                  >
                    <span>{link.label}</span>
                    <FiArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity text-xs text-white inline-block" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Details */}
          <div className="md:col-span-4 flex flex-col">
            <h4 className="text-xs font-mono uppercase tracking-wider text-brand-muted mb-4">
              Direct Contact
            </h4>
            <div className="space-y-2.5 sm:space-y-3 mb-4 sm:mb-6">
              <div>
                <span className="block text-xs text-brand-muted font-mono mb-0.5">Email Enquiry</span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-sm text-brand-text hover:text-white transition-colors break-words block max-w-full min-h-[44px] py-1 inline-flex items-center"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>

              <div>
                <span className="block text-xs text-brand-muted font-mono mb-0.5">WhatsApp (Direct)</span>
                <a
                  href={SITE_CONFIG.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-brand-text hover:text-white transition-colors inline-flex items-center gap-1 break-words max-w-full min-h-[44px] py-1"
                >
                  <span className="break-words">{SITE_CONFIG.whatsappNumber}</span>
                  <FiArrowUpRight className="text-xs text-white shrink-0 inline-block" aria-hidden="true" />
                </a>
              </div>

              <div>
                <span className="block text-xs text-brand-muted font-mono mb-0.5">Instagram (Portfolio)</span>
                <a
                  href={SITE_CONFIG.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-brand-text hover:text-white transition-colors inline-flex items-center gap-1 break-words max-w-full min-h-[44px] py-1"
                >
                  <span className="break-words">@{SITE_CONFIG.instagramHandle}</span>
                  <FiArrowUpRight className="text-xs text-white shrink-0 inline-block" aria-hidden="true" />
                </a>
              </div>

              <div>
                <span className="block text-xs text-brand-muted font-mono mb-0.5">Facebook</span>
                <a
                  href={SITE_CONFIG.facebookLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-brand-text hover:text-white transition-colors inline-flex items-center gap-1 break-words max-w-full min-h-[44px] py-1"
                >
                  <span className="break-words">CodeNest</span>
                  <FiArrowUpRight className="text-xs text-white shrink-0 inline-block" aria-hidden="true" />
                </a>
              </div>

              <div>
                <span className="block text-xs text-brand-muted font-mono mb-0.5">Regions</span>
                <span className="text-sm text-brand-text/80 block break-words">
                  India (IST) &bull; UAE (Gulf Time, UTC+4)
                </span>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-white/5 bg-brand-surface/70 text-xs text-brand-muted leading-relaxed">
              <strong className="text-brand-text block mb-1">Direct Client Ownership</strong>
              Clients own their domain, hosting, database, code, and payment accounts directly. Zero vendor lock-in.
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-4 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs font-mono text-brand-muted text-center sm:text-left"
        >
          <div>
            &copy; {new Date().getFullYear()} CodeNest Creative Technology. All rights reserved.
          </div>

          <div className="flex items-center gap-6">

            <button
              onClick={scrollToTop}
              className="hover:text-olive-highlight transition-colors flex items-center gap-1 cursor-pointer min-h-[44px] px-2"
              aria-label="Back to top"
            >
              <span>TOP</span>
              <FiArrowUp className="inline-block" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
