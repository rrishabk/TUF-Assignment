"use client";

import {
  memo,
  useEffect,
  useMemo,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type TouchEvent
} from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { format, isSameDay, isWithinInterval } from "date-fns";
import type { CalendarDay, DateRange } from "@/lib/types";
import { cn } from "@/lib/cn";

type CalendarGridProps = {
  monthKey: string;
  weekdayLabels: string[];
  days: CalendarDay[];
  selectedDate: Date;
  selection: DateRange;
  previewRange: DateRange;
  isDragging: boolean;
  direction: 1 | -1;
  onSelect: (date: Date) => void;
  onDragStart: (date: Date) => void;
  onDragMove: (date: Date) => void;
  onDragEnd: (date?: Date) => void;
  onHoverPreview: (date: Date | null) => void;
  onMoveFocus: (offset: number) => void;
};

type DayButtonProps = {
  day: CalendarDay;
  isSelected: boolean;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  isInPreviewRange: boolean;
  isInCommittedRange: boolean;
  isDragging: boolean;
  suppressClickRef: React.MutableRefObject<boolean>;
  dragOriginKeyRef: React.MutableRefObject<string | null>;
  onSelect: (date: Date) => void;
  onDragStart: (date: Date) => void;
  onDragMove: (date: Date) => void;
  onDragEnd: (date?: Date) => void;
  onHoverPreview: (date: Date | null) => void;
  onMoveFocus: (offset: number) => void;
  buttonRef?: (node: HTMLButtonElement | null) => void;
};

const smoothEase = [0.22, 1, 0.36, 1] as const;

const gridVariants: Variants = {
  initial: (direction: 1 | -1) => ({
    opacity: 0,
    x: direction > 0 ? 36 : -36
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
    x: direction > 0 ? -36 : 36,
    transition: {
      duration: 0.3,
      ease: smoothEase
    }
  })
};

function isDateInRange(date: Date, range: DateRange) {
  return Boolean(
    range.start &&
      range.end &&
      isWithinInterval(date, {
        start: range.start,
        end: range.end
      })
  );
}

function isRangeBoundary(date: Date, value: Date | null) {
  return value ? isSameDay(date, value) : false;
}

function getDateFromTouch(event: TouchEvent<HTMLDivElement>, days: CalendarDay[]) {
  const touch = event.touches[0];

  if (!touch) {
    return null;
  }

  const element = document.elementFromPoint(touch.clientX, touch.clientY);
  const target = element instanceof HTMLElement ? element.closest("[data-day-key]") : null;
  const dayKey = target instanceof HTMLElement ? target.dataset.dayKey : undefined;

  if (!dayKey) {
    return null;
  }

  return days.find((day) => day.key === dayKey) ?? null;
}

const DayButton = memo(function DayButton({
  day,
  isSelected,
  isRangeStart,
  isRangeEnd,
  isInPreviewRange,
  isInCommittedRange,
  isDragging,
  suppressClickRef,
  dragOriginKeyRef,
  onSelect,
  onDragStart,
  onDragMove,
  onDragEnd,
  onHoverPreview,
  onMoveFocus,
  buttonRef
}: DayButtonProps) {
  const showPreviewOnly = isDragging && isInPreviewRange;
  const showRangeFill = showPreviewOnly || isInCommittedRange;

  const handleMouseDown = (event: MouseEvent<HTMLButtonElement>) => {
    if (event.button !== 0) {
      return;
    }

    dragOriginKeyRef.current = day.key;
    suppressClickRef.current = false;
    onDragStart(day.date);
  };

  const handleHoverMove = () => {
    if (isDragging) {
      if (dragOriginKeyRef.current && dragOriginKeyRef.current !== day.key) {
        suppressClickRef.current = true;
      }

      onDragMove(day.date);
      return;
    }

    onHoverPreview(day.date);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        onMoveFocus(-1);
        break;
      case "ArrowRight":
        event.preventDefault();
        onMoveFocus(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        onMoveFocus(-7);
        break;
      case "ArrowDown":
        event.preventDefault();
        onMoveFocus(7);
        break;
      case "Home":
        event.preventDefault();
        onMoveFocus(-day.date.getDay());
        break;
      case "End":
        event.preventDefault();
        onMoveFocus(6 - day.date.getDay());
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        onSelect(day.date);
        break;
      default:
        break;
    }
  };

  return (
    <button
      ref={buttonRef}
      key={day.key}
      data-day-key={day.key}
      type="button"
      role="gridcell"
      tabIndex={isSelected ? 0 : -1}
      aria-selected={isSelected}
      aria-current={day.isToday ? "date" : undefined}
      aria-label={`${format(day.date, "EEEE, MMMM d, yyyy")}${isRangeStart ? ", range start" : ""}${isRangeEnd ? ", range end" : ""}${day.isToday ? ", today" : ""}`}
      onFocus={() => onHoverPreview(null)}
      onBlur={() => onHoverPreview(null)}
      onClick={() => {
        if (suppressClickRef.current) {
          suppressClickRef.current = false;
          return;
        }

        onSelect(day.date);
      }}
      onKeyDown={handleKeyDown}
      onMouseDown={handleMouseDown}
      onMouseEnter={handleHoverMove}
      onMouseLeave={() => {
        if (!isDragging) {
          onHoverPreview(null);
        }
      }}
      onMouseUp={() => onDragEnd(day.date)}
      onTouchStart={() => {
        dragOriginKeyRef.current = day.key;
        suppressClickRef.current = false;
        onDragStart(day.date);
      }}
      className={cn(
        "relative aspect-square overflow-hidden rounded-2xl border p-2 text-left shadow-sm transition sm:p-3",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-white/60",
        day.isCurrentMonth
          ? "border-white/90 bg-white/80 text-slate-800"
          : "border-transparent bg-white/35 text-slate-400",
        (isRangeStart || isRangeEnd || isSelected) && "text-slate-950"
      )}
      style={
        isRangeStart || isRangeEnd || isSelected
          ? { borderColor: "var(--accent)" }
          : undefined
      }
    >
      <AnimatePresence initial={false}>
        {showRangeFill ? (
          <motion.span
            key={`fill-${day.key}-${showPreviewOnly ? "preview" : "commit"}`}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.2, ease: smoothEase }}
            className="absolute inset-[2px] rounded-[18px]"
            style={{
              background: showPreviewOnly
                ? "var(--accent-light)"
                : "linear-gradient(180deg, color-mix(in srgb, var(--accent) 18%, white) 0%, color-mix(in srgb, var(--accent) 30%, white) 100%)"
            }}
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {isRangeStart || isRangeEnd || isSelected ? (
          <motion.span
            key={`badge-${day.key}-${isRangeStart ? "start" : isRangeEnd ? "end" : "single"}`}
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.18, ease: smoothEase }}
            className="absolute inset-[2px] rounded-[18px] shadow-[0_10px_25px_rgba(15,23,42,0.08)]"
            style={{
              border: "1px solid var(--accent)",
              background:
                "linear-gradient(180deg, color-mix(in srgb, var(--accent) 18%, white) 0%, color-mix(in srgb, var(--accent) 34%, white) 100%)"
            }}
          />
        ) : null}
      </AnimatePresence>

      {day.isToday ? (
        <span
          className="pointer-events-none absolute inset-[6px] rounded-[16px] border-2 border-dashed"
          style={{ borderColor: "var(--accent)" }}
          aria-hidden="true"
        />
      ) : null}

      <span className="relative z-10 text-sm font-semibold sm:text-base">{day.label}</span>
      <span className="relative z-10 mt-2 block text-[10px] leading-4 text-slate-500 sm:mt-3 sm:text-[11px]">
        {isRangeStart && !isRangeEnd
          ? "Start"
          : isRangeEnd && !isRangeStart
            ? "End"
            : day.meta}
      </span>
    </button>
  );
});

function CalendarGridComponent({
  monthKey,
  weekdayLabels,
  days,
  selectedDate,
  selection,
  previewRange,
  isDragging,
  direction,
  onSelect,
  onDragStart,
  onDragMove,
  onDragEnd,
  onHoverPreview,
  onMoveFocus
}: CalendarGridProps) {
  const dragOriginKeyRef = useRef<string | null>(null);
  const suppressClickRef = useRef(false);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const dayStateMap = useMemo(
    () =>
      days.reduce<Record<string, { isSelected: boolean; isRangeStart: boolean; isRangeEnd: boolean; isInPreviewRange: boolean; isInCommittedRange: boolean }>>(
        (accumulator, day) => {
          accumulator[day.key] = {
            isSelected: isSameDay(day.date, selectedDate),
            isRangeStart: isRangeBoundary(day.date, previewRange.start),
            isRangeEnd: isRangeBoundary(day.date, previewRange.end),
            isInPreviewRange: isDateInRange(day.date, previewRange),
            isInCommittedRange: isDateInRange(day.date, selection)
          };
          return accumulator;
        },
        {}
      ),
    [days, previewRange, selectedDate, selection]
  );

  useEffect(() => {
    const activeKey = days.find((day) => isSameDay(day.date, selectedDate))?.key;

    if (!activeKey) {
      return;
    }

    const activeButton = buttonRefs.current[activeKey];

    if (activeButton && document.activeElement?.getAttribute("data-day-key")) {
      activeButton.focus();
    }
  }, [days, selectedDate]);

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (!isDragging) {
      return;
    }

    const touchedDay = getDateFromTouch(event, days);

    if (touchedDay) {
      if (dragOriginKeyRef.current && dragOriginKeyRef.current !== touchedDay.key) {
        suppressClickRef.current = true;
      }

      onDragMove(touchedDay.date);
    }
  };

  const finishDrag = (date?: Date) => {
    if (!isDragging) {
      return;
    }

    onDragEnd(date);
    dragOriginKeyRef.current = null;
  };

  return (
    <div className="space-y-4 rounded-[28px] border border-white/70 bg-white/55 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur sm:p-4">
      <div className="grid grid-cols-7 gap-2" role="row">
        {weekdayLabels.map((label) => (
          <span
            key={label}
            role="columnheader"
            className="px-1 text-center text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400 sm:px-2 sm:text-xs"
          >
            {label}
          </span>
        ))}
      </div>
      <div
        className="relative min-h-[304px] overflow-hidden touch-none sm:min-h-[376px]"
        role="grid"
        aria-label="Month date grid"
        onMouseLeave={() => {
          onHoverPreview(null);
          if (isDragging) {
            finishDrag();
          }
        }}
        onTouchMove={handleTouchMove}
        onTouchEnd={() => finishDrag()}
        onTouchCancel={() => finishDrag()}
      >
        <AnimatePresence custom={direction} initial={false} mode="popLayout">
          <motion.div
            key={monthKey}
            custom={direction}
            variants={gridVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 grid grid-cols-7 gap-2 sm:gap-3"
            role="rowgroup"
          >
            {days.map((day) => {
              const state = dayStateMap[day.key];

              return (
                <DayButton
                  key={day.key}
                  day={day}
                  isSelected={state.isSelected}
                  isRangeStart={state.isRangeStart}
                  isRangeEnd={state.isRangeEnd}
                  isInPreviewRange={state.isInPreviewRange}
                  isInCommittedRange={state.isInCommittedRange}
                  isDragging={isDragging}
                  suppressClickRef={suppressClickRef}
                  dragOriginKeyRef={dragOriginKeyRef}
                  onSelect={onSelect}
                  onDragStart={onDragStart}
                  onDragMove={onDragMove}
                  onDragEnd={finishDrag}
                  onHoverPreview={onHoverPreview}
                  onMoveFocus={onMoveFocus}
                  buttonRef={(node) => {
                    buttonRefs.current[day.key] = node;
                  }}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export const CalendarGrid = memo(CalendarGridComponent);
