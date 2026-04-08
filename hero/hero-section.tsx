"use client";

import { useEffect, useMemo } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { MapPinned, SunMedium } from "lucide-react";

type HeroSectionProps = {
  monthKey: string;
  monthName: string;
  monthShort: string;
  dayLabel: string;
  direction: 1 | -1;
  onAccentChange: (value: { accent: string; accentLight: string }) => void;
};

const smoothEase = [0.22, 1, 0.36, 1] as const;

const textVariants: Variants = {
  initial: (direction: 1 | -1) => ({
    opacity: 0,
    x: direction > 0 ? 28 : -28
  }),
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3,
      ease: smoothEase
    }
  },
  exit: (direction: 1 | -1) => ({
    opacity: 0,
    x: direction > 0 ? -28 : 28,
    transition: {
      duration: 0.3,
      ease: smoothEase
    }
  })
};

const imageVariants: Variants = {
  initial: (direction: 1 | -1) => ({
    opacity: 0,
    x: direction > 0 ? 32 : -32,
    scale: 0.98
  }),
  animate: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: smoothEase
    }
  },
  exit: (direction: 1 | -1) => ({
    opacity: 0,
    x: direction > 0 ? -32 : 32,
    scale: 0.98,
    transition: {
      duration: 0.3,
      ease: smoothEase
    }
  })
};

function createHeroImage(monthName: string) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f6c981" />
          <stop offset="28%" stop-color="#f6e8bf" />
          <stop offset="64%" stop-color="#9fc4cf" />
          <stop offset="100%" stop-color="#4f6d7a" />
        </linearGradient>
        <radialGradient id="sun" cx="20%" cy="25%" r="40%">
          <stop offset="0%" stop-color="#fff9d5" stop-opacity="0.95" />
          <stop offset="100%" stop-color="#fff9d5" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="560" fill="url(#bg)" />
      <rect width="800" height="560" fill="url(#sun)" />
      <path d="M0 390C75 350 130 320 210 326C294 334 343 395 438 401C536 407 620 343 698 338C744 335 774 347 800 362V560H0Z" fill="#6d8a64" fill-opacity="0.55" />
      <path d="M0 430C82 404 153 374 235 386C314 397 385 448 472 452C582 456 677 382 800 371V560H0Z" fill="#355463" fill-opacity="0.6" />
      <path d="M0 458C79 432 162 418 258 438C356 459 424 514 526 521C619 526 694 490 800 450V560H0Z" fill="#e7b56f" fill-opacity="0.42" />
      <text x="60" y="482" fill="#ffffff" fill-opacity="0.72" font-size="64" font-family="Arial, Helvetica, sans-serif" font-weight="700">${monthName}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function toCssColor(red: number, green: number, blue: number) {
  return `rgb(${red}, ${green}, ${blue})`;
}

function toCssLight(red: number, green: number, blue: number) {
  return `rgba(${red}, ${green}, ${blue}, 0.22)`;
}

export function HeroSection({
  monthKey,
  monthName,
  monthShort,
  dayLabel,
  direction,
  onAccentChange
}: HeroSectionProps) {
  const heroImageSrc = useMemo(() => createHeroImage(monthName), [monthName]);

  useEffect(() => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.src = heroImageSrc;

    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d", { willReadFrequently: true });

        if (!context) {
          onAccentChange({ accent: "#60a5fa", accentLight: "rgba(96, 165, 250, 0.22)" });
          return;
        }

        canvas.width = 24;
        canvas.height = 24;
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const { data } = context.getImageData(0, 0, canvas.width, canvas.height);

        let red = 0;
        let green = 0;
        let blue = 0;
        let samples = 0;

        for (let index = 0; index < data.length; index += 16) {
          red += data[index];
          green += data[index + 1];
          blue += data[index + 2];
          samples += 1;
        }

        if (!samples) {
          onAccentChange({ accent: "#60a5fa", accentLight: "rgba(96, 165, 250, 0.22)" });
          return;
        }

        const nextRed = Math.min(255, Math.round(red / samples));
        const nextGreen = Math.min(255, Math.round(green / samples));
        const nextBlue = Math.min(255, Math.round(blue / samples));

        onAccentChange({
          accent: toCssColor(nextRed, nextGreen, nextBlue),
          accentLight: toCssLight(nextRed, nextGreen, nextBlue)
        });
      } catch {
        onAccentChange({ accent: "#60a5fa", accentLight: "rgba(96, 165, 250, 0.22)" });
      }
    };

    image.onerror = () => {
      onAccentChange({ accent: "#60a5fa", accentLight: "rgba(96, 165, 250, 0.22)" });
    };
  }, [heroImageSrc, onAccentChange]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: smoothEase }}
      className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/20 shadow-[0_18px_40px_rgba(15,23,42,0.08),0_30px_80px_rgba(15,23,42,0.16)] backdrop-blur-xl transition-transform duration-500"
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(15,23,42,0.12),rgba(255,255,255,0.08)_35%,rgba(101,163,13,0.14)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.5),transparent_28%),radial-gradient(circle_at_bottom_right,var(--accent-light),transparent_30%)]" />
      <div className="absolute -left-10 top-10 h-24 w-24 rounded-full bg-white/30 blur-2xl" />
      <div className="absolute right-10 top-8 h-16 w-16 rounded-full border border-white/40 bg-white/10" />
      <div className="relative grid min-h-[320px] gap-8 overflow-hidden rounded-3xl px-5 pb-12 pt-5 sm:px-7 sm:pt-7 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.2 }} className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.26em] text-white/90 backdrop-blur">
            <SunMedium className="h-4 w-4" />
            Wall Calendar
          </motion.div>
          <div className="relative min-h-[180px] max-w-xl overflow-hidden">
            <AnimatePresence custom={direction} initial={false} mode="popLayout">
              <motion.div
                key={monthKey}
                custom={direction}
                variants={textVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4 text-white"
              >
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-white/70">
                  Collector Edition
                </p>
                <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                  {monthName}
                </h1>
                <p className="max-w-md text-sm leading-6 text-white/80 sm:text-base">
                  A premium wall calendar inspired by printed paper, with a layered month plate,
                  soft glass surfaces, and room for the notes that live around your day.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-white/90">
            <motion.div whileHover={{ y: -2, scale: 1.02 }} transition={{ duration: 0.2 }} className="rounded-2xl border border-white/40 bg-white/15 px-4 py-3 backdrop-blur shadow-[0_10px_24px_rgba(15,23,42,0.08)] transition-all duration-300">
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/60">Feature</p>
              <p className="mt-1 font-medium">Glassmorphism calendar deck</p>
            </motion.div>
            <motion.div whileHover={{ y: -2, scale: 1.02 }} transition={{ duration: 0.2 }} className="rounded-2xl border border-white/40 bg-white/15 px-4 py-3 backdrop-blur shadow-[0_10px_24px_rgba(15,23,42,0.08)] transition-all duration-300">
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/60">Mood</p>
              <p className="mt-1 font-medium">Warm paper, soft daylight</p>
            </motion.div>
          </div>
        </div>

        <div className="relative flex min-h-[260px] items-end justify-start lg:justify-end">
          <div className="relative h-[280px] w-full max-w-sm overflow-hidden rounded-[28px]">
            <AnimatePresence custom={direction} initial={false} mode="popLayout">
              <motion.div
                key={monthKey}
                custom={direction}
                variants={imageVariants}
                whileHover={{ scale: 1.015, y: -3 }}
                transition={{ duration: 0.25, ease: smoothEase }}
                initial="initial"
                animate="animate"
                exit="exit"
                className="absolute inset-0 rounded-[28px] border border-white/45 bg-white/18 p-5 shadow-[0_14px_30px_rgba(15,23,42,0.08),0_20px_60px_rgba(15,23,42,0.18)] backdrop-blur-md"
              >
                <div className="absolute -left-4 -top-4 h-10 w-10 rounded-2xl blur-md" style={{ backgroundColor: "var(--accent-light)" }} />
                <div className="flex items-end justify-between text-white">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-white/60">Month Plate</p>
                    <p className="mt-2 text-5xl font-semibold leading-none tracking-[-0.05em]">
                      {monthShort}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/40 bg-white/15 px-4 py-3 text-right shadow-[0_8px_20px_rgba(15,23,42,0.08)] transition-all duration-300">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/60">Date</p>
                    <p className="mt-1 text-3xl font-semibold leading-none">{dayLabel}</p>
                  </div>
                </div>
                <div className="mt-8 rounded-[24px] border border-white/45 bg-white/75 p-4 text-slate-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_14px_28px_rgba(15,23,42,0.08)] transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Scene</p>
                      <p className="mt-1 text-lg font-semibold">Sunday Market Light</p>
                    </div>
                    <MapPinned className="h-5 w-5 text-slate-500" />
                  </div>
                  <motion.img
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.25, ease: smoothEase }}
                    src={heroImageSrc}
                    alt={`${monthName} hero scene`}
                    className="mt-4 h-40 w-full rounded-[20px] object-cover shadow-[0_12px_24px_rgba(15,23,42,0.12)] transition-transform duration-300"
                    draggable={false}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-white/10 [clip-path:polygon(0_42%,100%_0,100%_100%,0_100%)]" />
      </div>
    </motion.section>
  );
}
