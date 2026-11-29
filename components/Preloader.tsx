"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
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

      // 1. Video soft scale and fade
      if (videoRef.current) {
        tl.to(
          videoRef.current,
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
      // 100% silent - no audio, sound completely removed
      video.muted = true;
      video.defaultMuted = true;
      video.volume = 0;
      video.playbackRate = 1.0;
      video.playsInline = true;
      video.loop = false;
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
      video.setAttribute("x5-playsinline", "");

      const startPlay = () => {
        if (!video || hasExitedRef.current) return;
        video.muted = true;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // If autoplay is still deferred, try again on touch
            const retry = () => {
              if (video && !hasExitedRef.current) {
                video.play().catch(() => {});
              }
              window.removeEventListener("touchstart", retry);
            };
            window.addEventListener("touchstart", retry, { once: true, passive: true });
          });
        }
      };

      startPlay();
      video.addEventListener("canplay", startPlay, { once: true });
      video.addEventListener("loadeddata", startPlay, { once: true });

      // Handle video playing duration guard
      const handlePlaying = () => {
        const vid = videoRef.current;
        const duration =
          vid && vid.duration && !isNaN(vid.duration) ? vid.duration : 4.0;
        guardTimer = setTimeout(() => {
          handleExit();
        }, (duration + 0.5) * 1000);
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
        video::-webkit-media-controls-start-playback-button { display: none !important; opacity: 0 !important; }
        video::-webkit-media-controls-play-button { display: none !important; opacity: 0 !important; }
        video::-webkit-media-controls-panel { display: none !important; opacity: 0 !important; }
        video::-webkit-media-controls-enclosure { display: none !important; opacity: 0 !important; }
      `}</style>

      {/* Zoomed out video container: perfectly centered, responsive, no edge cropping */}
      <div className="relative w-full h-full max-w-[85vw] md:max-w-[78vw] lg:max-w-[72vw] xl:max-w-[65vw] max-h-[65vh] md:max-h-[70vh] flex items-center justify-center p-4 sm:p-6 pointer-events-none">
        <video
          ref={videoRef}
          src="/motion.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          controls={false}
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
            setTimeout(handleManualExit, 500);
          }}
          className="w-full h-full object-contain pointer-events-none select-none"
        />
      </div>

      {/* Soft radial vignette overlay so no video edge shows */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.85)_100%)] shadow-[inset_0_0_120px_rgba(0,0,0,0.95)]" />
    </div>
  );
}
