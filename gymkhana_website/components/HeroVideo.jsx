"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { video } from "motion/react-client";

const HeroVideo = () => {
  const videoPath = "/homepage/homepage_video.mp4";
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    // Browsers only autoplay muted video, and React doesn't reliably
    // server-render the `muted` attribute, so set it before playing.
    video.muted = true;
    video.play().catch(() => {});
  }, [prefersReducedMotion]);

  const scrollToContent = () => {
    window.scrollTo({
      top: sectionRef.current.getBoundingClientRect().bottom + window.scrollY,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    // -mt-20 cancels the public layout's pt-20 so the video sits behind the navbar
    <section
      ref={sectionRef}
      className="relative -mt-20 h-svh w-full overflow-hidden bg-[#0d2234]"
    >
      <h1 className="sr-only">Students&apos; Gymkhana, IIT Indore</h1>

      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={videoPath}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
      />

      {/* Soft shade at the top keeps the white navbar text readable */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/50 to-transparent" />

      <button
        type="button"
        onClick={scrollToContent}
        aria-label="Scroll to content"
        className="absolute bottom-6 right-5 cursor-pointer p-2 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:translate-y-1 sm:right-8"
      >
        <svg
          className="h-14 w-8"
          viewBox="0 0 32 56"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 2v52M2 40l14 14 14-14" />
        </svg>
      </button>
    </section>
  );
};

export default HeroVideo;
