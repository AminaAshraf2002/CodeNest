"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { FaWhatsapp, FaInstagram, FaEnvelope, FaFacebook } from "react-icons/fa6";
import { SITE_CONFIG } from "@/data/site";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";

const FONT = { fontFamily: "'Outfit', sans-serif" } as const;

export default function ContactCta() {
  return (
    <section
      className="relative py-10 sm:py-14 overflow-hidden border-t border-white/10 bg-black flex justify-center items-center px-4 sm:px-6"
    >
      <div
        data-anim="zoom-in"
        className="relative z-10 w-full flex justify-center"
      >
        <div
          className="w-full sm:w-auto max-w-full p-3 sm:py-2.5 sm:px-6 rounded-2xl border border-white/20 bg-white/[0.04] backdrop-blur-xl flex flex-wrap items-center justify-center gap-3 sm:gap-5"
          style={{
            borderStyle: "dashed",
          }}
        >
          {/* Row 1 on mobile: Button + 3 Icons */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
            <Link
              href="/contact"
              style={FONT}
              className="min-h-[44px] px-4 py-2 rounded-md bg-white text-black font-semibold [font-size:0.85rem] inline-flex items-center justify-center hover:scale-105 hover:bg-white/95 transition-all shrink-0 select-none shadow-md"
            >
              Get a Free Quote
            </Link>

            <div className="flex items-center justify-center gap-2 text-white/80">
              <a
                href={SITE_CONFIG.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:text-white hover:scale-110 transition-all cursor-pointer"
              >
                <FaWhatsapp className="text-[#25D366] text-base" />
              </a>
              <a
                href={SITE_CONFIG.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:text-white hover:scale-110 transition-all cursor-pointer"
              >
                <FaInstagram className="text-base" />
              </a>
              <a
                href={SITE_CONFIG.facebookLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:text-[#1877F2] hover:scale-110 transition-all cursor-pointer"
              >
                <FaFacebook className="text-base" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email"
                className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:text-white hover:scale-110 transition-all cursor-pointer"
              >
                <FaEnvelope className="text-base" />
              </a>
            </div>
          </div>

          {/* Row 2 on mobile: Horizontal Divider Line */}
          <div className="w-full h-px bg-white/10 block sm:hidden" />

          {/* Vertical divider on desktop (640px and above) */}
          <span className="hidden sm:block w-px h-3.5 bg-white/20" />

          {/* CodeNest Creative Technology label */}
          <span
            style={FONT}
            className="text-white/90 [font-size:0.875rem] font-medium text-center w-full sm:w-auto"
          >
            CodeNest Creative Technology
          </span>
        </div>
      </div>
    </section>
  );
}
