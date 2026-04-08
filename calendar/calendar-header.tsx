"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

type CalendarHeaderProps = {
  monthKey: string;
  monthLabel: string;
  selectedLabel: string;
  direction: 1 | -1;
  onPrevious: () => void;
  onNext: () => void;
};

const smoothEase = [0.22, 1, 0.36, 1] as const;

const monthVariants: Variants = {
  initial: (direction: 1 | -1) => ({
    opacity: 0,
    x: direction > 0 ? 24 : -24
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
    x: direction > 0 ? -24 : 24,
    transition: {
      duration: 0.3,
      ease: smoothEase
    }
  })
};

export function CalendarHeader({
  monthKey,
  monthLabel,
  selectedLabel,
  direction,
  onPrevious,
  onNext
}: CalendarHeaderProps) {
  return (
    <div className="flex flex-col gap-5 rounded-[28px] border border-white/70 bg-white/50 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_12px_28px_rgba(15,23,42,0.06)] backdrop-blur transition-all duration-500 sm:flex-row sm:items-end sm:justify-between sm:p-5">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
          Calendar Sheet
        </p>
        <div className="relative mt-2 min-h-[40px] overflow-hidden">
          <AnimatePresence custom={direction} initial={false} mode="popLayout">
            <motion.h2
              key={monthKey}
              custom={direction}
              variants={monthVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="text-3xl font-semibold tracking-[-0.04em] text-slate-900"
            >
              {monthLabel}
            </motion.h2>
          </AnimatePresence>
        </div>
        <p className="mt-2 text-sm text-slate-600">Focused date: {selectedLabel}</p>
      </div>
      <div className="flex items-center gap-3 self-start sm:self-auto">
        <motion.button
          type="button"
          whileHover={{ scale: 1.05, y: -1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPrevious}
          className="rounded-2xl border border-white/80 bg-white/70 p-3 text-slate-700 shadow-[0_10px_22px_rgba(15,23,42,0.06)] transition-all duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-white/60"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-5 w-5" />
        </motion.button>
        <motion.button
          type="button"
          whileHover={{ scale: 1.05, y: -1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="rounded-2xl border border-white/80 bg-white/70 p-3 text-slate-700 shadow-[0_10px_22px_rgba(15,23,42,0.06)] transition-all duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-white/60"
          aria-label="Next month"
        >
          <ChevronRight className="h-5 w-5" />
        </motion.button>
      </div>
    </div>
  );
}
