"use client";

import { useRef, type TouchEvent } from "react";
import type { CalendarDay, DateRange } from "@/lib/types";
import { CalendarHeader } from "@/calendar/calendar-header";
import { CalendarGrid } from "@/calendar/calendar-grid";
import { UpcomingList } from "@/calendar/upcoming-list";

type CalendarPanelProps = {
  monthKey: string;
  monthLabel: string;
  weekdayLabels: string[];
  days: CalendarDay[];
  selectedDate: Date;
  selectedLabel: string;
  selection: DateRange;
  previewRange: DateRange;
  isDragging: boolean;
  direction: 1 | -1;
  onPrevious: () => void;
  onNext: () => void;
  onSelect: (date: Date) => void;
  onDragStart: (date: Date) => void;
  onDragMove: (date: Date) => void;
  onDragEnd: (date?: Date) => void;
  onHoverPreview: (date: Date | null) => void;
  onMoveFocus: (offset: number) => void;
};

export function CalendarPanel({
  monthKey,
  monthLabel,
  weekdayLabels,
  days,
  selectedDate,
  selectedLabel,
  selection,
  previewRange,
  isDragging,
  direction,
  onPrevious,
  onNext,
  onSelect,
  onDragStart,
  onDragMove,
  onDragEnd,
  onHoverPreview,
  onMoveFocus
}: CalendarPanelProps) {
  const touchStartRef = useRef<{ x: number; y: number; isSwipeCandidate: boolean } | null>(
    null
  );

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    if (window.innerWidth >= 640) {
      touchStartRef.current = null;
      return;
    }

    const touch = event.touches[0];

    if (!touch) {
      return;
    }

    const target = event.target instanceof HTMLElement ? event.target : null;
    const isDateTouch = Boolean(target?.closest("[data-day-key]"));

    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      isSwipeCandidate: !isDateTouch
    };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (window.innerWidth >= 640 || !touchStartRef.current?.isSwipeCandidate) {
      touchStartRef.current = null;
      return;
    }

    const touch = event.changedTouches[0];

    if (!touch) {
      touchStartRef.current = null;
      return;
    }

    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;
    const isHorizontalSwipe = Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2;

    if (isHorizontalSwipe) {
      if (deltaX < 0) {
        onNext();
      } else {
        onPrevious();
      }
    }

    touchStartRef.current = null;
  };

  return (
    <section
      className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/30 p-4 shadow-[0_28px_80px_rgba(15,23,42,0.14)] backdrop-blur-xl sm:p-6"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Calendar planner"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.7),transparent_36%),linear-gradient(180deg,rgba(255,255,255,0.28),rgba(255,255,255,0.14))]" />
      <div className="absolute -right-10 top-12 h-24 w-24 rounded-full bg-sky-100/70 blur-2xl" />
      <div className="relative space-y-6">
        <CalendarHeader
          monthKey={monthKey}
          monthLabel={monthLabel}
          selectedLabel={selectedLabel}
          direction={direction}
          onNext={onNext}
          onPrevious={onPrevious}
        />
        <CalendarGrid
          monthKey={monthKey}
          weekdayLabels={weekdayLabels}
          days={days}
          selectedDate={selectedDate}
          selection={selection}
          previewRange={previewRange}
          isDragging={isDragging}
          direction={direction}
          onSelect={onSelect}
          onDragStart={onDragStart}
          onDragMove={onDragMove}
          onDragEnd={onDragEnd}
          onHoverPreview={onHoverPreview}
          onMoveFocus={onMoveFocus}
        />
        <UpcomingList anchorDate={selectedDate} />
      </div>
    </section>
  );
}
