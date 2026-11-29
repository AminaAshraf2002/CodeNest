"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [showPosterFallback, setShowPosterFallback] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const hasExitedRef = useRef(false);

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(false);
      window.dispatchEvent(new CustomEvent("preloader-transition-start"));
      return;
    }

    // Lock page scroll while preloader is visible
    document.body.style.overflow = "hidden";

    const video = videoRef.current;
    let fallbackTimer: NodeJS.Timeout | null = null;
    let guardTimer: NodeJS.Timeout | null = null;
    let fallbackDurationTimer: NodeJS.Timeout | null = null;

    // Preloader finishes with bottom-to-top slide curtain animation
    const handleExit = () => {
      if (hasExitedRef.current) return;
      hasExitedRef.current = true;

      // Start hero animations synchronously as the curtain begins sliding up
      window.dispatchEvent(new CustomEvent("preloader-transition-start"));

      if (!containerRef.current) {
        document.body.style.overflow = "";
        setIsVisible(false);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          setIsVisible(false);
        },
      });

      // 1. Media soft scale and fade
      const mediaEl = videoRef.current;
      const posterEl = posterRef.current;
      if (mediaEl) {
        tl.to(
          mediaEl,
          {
            scale: 1.05,
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          0
        );
      }
      if (posterEl) {
        tl.to(
          posterEl,
          {
            scale: 1.05,
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          0
        );
      }

      // 2. Bottom to top curtain slide reveal (slides up out of view smoothly)
      tl.to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 0.85,
          ease: "power4.inOut",
        },
        0.05
      );
    };

    if (video) {
      // 100% silent - force mute in JS before playing (Rule 2)
      video.muted = true;
      video.defaultMuted = true;
      video.volume = 0;
      video.playbackRate = 1.0;
      video.playsInline = true;
      video.loop = false;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
      video.setAttribute("x5-playsinline", "");

      const handleAutoplayBlocked = () => {
        // Fallback if play() is rejected (e.g. Low Power Mode):
        // 1. Do NOT show the native play button.
        // 2. Show the poster image of the logo instead (with same fade-in/fade-out).
        // 3. Make sure the loader still finishes and hides itself after its normal duration.
        setShowPosterFallback(true);
        if (!fallbackDurationTimer && !hasExitedRef.current) {
          fallbackDurationTimer = setTimeout(() => {
            handleExit();
          }, 3800);
        }
      };

      const startPlay = () => {
        if (!video || hasExitedRef.current) return;
        video.muted = true;
        video.defaultMuted = true;
        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");
        video.setAttribute("webkit-playsinline", "");

        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            handleAutoplayBlocked();
          });
        }
      };

      startPlay();
      video.addEventListener("canplay", startPlay, { once: true });
      video.addEventListener("loadeddata", startPlay, { once: true });

      // Handle video playing duration guard
      const handlePlaying = () => {
        if (fallbackDurationTimer) {
          clearTimeout(fallbackDurationTimer);
          fallbackDurationTimer = null;
        }
        setShowPosterFallback(false);
        const vid = videoRef.current;
        const duration =
          vid && vid.duration && !isNaN(vid.duration) ? vid.duration : 4.0;
        guardTimer = setTimeout(() => {
          handleExit();
        }, (duration + 0.3) * 1000);
      };

      video.addEventListener("playing", handlePlaying, { once: true });

      // Anti-stuck safety timer: under no circumstance will user be stuck for more than 4.5s
      fallbackTimer = setTimeout(() => {
        handleExit();
      }, 4500);
    } else {
      handleExit();
    }

    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (guardTimer) clearTimeout(guardTimer);
      if (fallbackDurationTimer) clearTimeout(fallbackDurationTimer);
      document.body.style.overflow = "";
    };
  }, []);

  const handleManualExit = () => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;
    window.dispatchEvent(new CustomEvent("preloader-transition-start"));

    if (!containerRef.current) {
      document.body.style.overflow = "";
      setIsVisible(false);
      return;
    }

    gsap.to(containerRef.current, {
      yPercent: -100,
      duration: 0.85,
      ease: "power4.inOut",
      onComplete: () => {
        document.body.style.overflow = "";
        setIsVisible(false);
      },
    });
  };

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-[#000000] select-none pointer-events-none overflow-hidden will-change-transform flex items-center justify-center"
      role="dialog"
      aria-label="CodeNest Loading Experience"
      aria-modal="true"
    >
      <style>{`
        video::-webkit-media-controls { display: none !important; opacity: 0 !important; }
        video::-webkit-media-controls-start-playback-button { display: none !important; -webkit-appearance: none; opacity: 0 !important; }
        video::-webkit-media-controls-play-button { display: none !important; opacity: 0 !important; }
        video::-webkit-media-controls-panel { display: none !important; opacity: 0 !important; }
        video::-webkit-media-controls-enclosure { display: none !important; opacity: 0 !important; }
      `}</style>

      {/* Zoomed out video container: perfectly centered, responsive, no edge cropping */}
      <div className="relative w-full h-full max-w-[85vw] md:max-w-[78vw] lg:max-w-[72vw] xl:max-w-[65vw] max-h-[65vh] md:max-h-[70vh] flex items-center justify-center p-4 sm:p-6 pointer-events-none">
        <video
          ref={videoRef}
          src="/motion.mp4"
          poster="/motion-poster.webp"
          autoPlay
          muted
          playsInline
          preload="auto"
          controlsList="nodownload noplaybackrate nofullscreen noremoteplayback"
          disablePictureInPicture
          disableRemotePlayback
          onEnded={handleManualExit}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration && v.currentTime >= v.duration - 0.12) {
              handleManualExit();
            }
          }}
          onError={() => {
            setShowPosterFallback(true);
            setTimeout(handleManualExit, 500);
          }}
          className={`w-full h-full object-contain pointer-events-none select-none transition-opacity duration-300 ${
            showPosterFallback ? "opacity-0" : "opacity-100"
          }`}
          style={{ pointerEvents: "none" }}
        />

        {showPosterFallback && (
          <img
            ref={posterRef}
            src="/motion-poster.webp"
            alt="CodeNest"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
            style={{ pointerEvents: "none" }}
          />
        )}
      </div>

      {/* Soft radial vignette overlay so no video edge shows */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.85)_100%)] shadow-[inset_0_0_120px_rgba(0,0,0,0.95)]" />
    </div>
  );
}
