"use client";

import { useMemo, useState } from "react";
import {
  addDays,
  addMonths,
  compareAsc,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  subMonths
} from "date-fns";
import type { CalendarDay, DateRange } from "@/lib/types";

function normalizeRange(first: Date, second: Date): DateRange {
  return compareAsc(first, second) <= 0
    ? { start: first, end: second }
    : { start: second, end: first };
}

function formatRangeLabel(range: DateRange) {
  if (!range.start || !range.end) {
    return "No date selected";
  }

  if (isSameDay(range.start, range.end)) {
    return format(range.start, "EEEE, MMMM d");
  }

  return `${format(range.start, "MMM d")} - ${format(range.end, "MMM d")}`;
}

export function useCalendar() {
  const [visibleMonth, setVisibleMonth] = useState(() => startOfMonth(new Date()));
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [selection, setSelection] = useState<DateRange>(() => ({
    start: new Date(),
    end: new Date()
  }));
  const [dragAnchor, setDragAnchor] = useState<Date | null>(null);
  const [previewDate, setPreviewDate] = useState<Date | null>(null);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);

  const days = useMemo<CalendarDay[]>(() => {
    const intervalStart = startOfWeek(startOfMonth(visibleMonth), { weekStartsOn: 1 });
    const intervalEnd = endOfWeek(endOfMonth(visibleMonth), { weekStartsOn: 1 });

    return eachDayOfInterval({
      start: intervalStart,
      end: intervalEnd
    }).map((date) => ({
      key: date.toISOString(),
      date,
      label: format(date, "d"),
      meta: isSameDay(date, new Date()) ? "Today" : format(date, "MMM"),
      isToday: isToday(date),
      isCurrentMonth: isSameMonth(date, visibleMonth)
    }));
  }, [visibleMonth]);

  const previewRange = useMemo<DateRange>(() => {
    if (isDragging && dragAnchor && previewDate) {
      return normalizeRange(dragAnchor, previewDate);
    }

    if (!isDragging && selection.start && hoverDate) {
      return normalizeRange(selection.start, hoverDate);
    }

    return selection;
  }, [dragAnchor, hoverDate, isDragging, previewDate, selection]);

  const monthLabel = format(visibleMonth, "MMMM yyyy");
  const monthName = format(visibleMonth, "MMMM");
  const monthShort = format(visibleMonth, "MMM");
  const dayLabel = format(selectedDate, "dd");
  const selectedLabel = formatRangeLabel(previewRange);
  const weekdayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const monthKey = format(visibleMonth, "yyyy-MM");

  const syncVisibleMonth = (nextDate: Date) => {
    if (!isSameMonth(nextDate, visibleMonth)) {
      setDirection(compareAsc(nextDate, visibleMonth) >= 0 ? 1 : -1);
      setVisibleMonth(startOfMonth(nextDate));
    }
  };

  const beginDragSelection = (date: Date) => {
    setHoverDate(null);
    setIsDragging(true);
    setDragAnchor(date);
    setPreviewDate(date);
    setSelectedDate(date);
  };

  const updateDragSelection = (date: Date) => {
    if (!isDragging || !dragAnchor) {
      return;
    }

    setPreviewDate(date);
    setSelectedDate(date);
  };

  const commitDragSelection = (date?: Date) => {
    if (!dragAnchor) {
      return;
    }

    const finalDate = date ?? previewDate ?? dragAnchor;
    const nextRange = normalizeRange(dragAnchor, finalDate);

    setSelection(nextRange);
    setSelectedDate(finalDate);
    setDragAnchor(null);
    setPreviewDate(null);
    setHoverDate(null);
    setIsDragging(false);
  };

  const selectDate = (date: Date) => {
    setSelection({ start: date, end: date });
    setSelectedDate(date);
    setDragAnchor(null);
    setPreviewDate(null);
    setHoverDate(null);
    setIsDragging(false);
    syncVisibleMonth(date);
  };

  const previewHoverRange = (date: Date | null) => {
    if (isDragging) {
      return;
    }

    setHoverDate(date);
  };

  const moveFocusDate = (offset: number) => {
    const nextDate = addDays(selectedDate, offset);
    setSelectedDate(nextDate);
    setHoverDate(null);
    syncVisibleMonth(nextDate);
  };

  return {
    visibleMonth,
    monthKey,
    monthLabel,
    monthName,
    monthShort,
    dayLabel,
    weekdayLabels,
    days,
    selectedDate,
    selectedLabel,
    selection,
    previewRange,
    isDragging,
    direction,
    selectDate,
    beginDragSelection,
    updateDragSelection,
    commitDragSelection,
    previewHoverRange,
    moveFocusDate,
    goToNextMonth: () => {
      setHoverDate(null);
      setDirection(1);
      setVisibleMonth((current) => addMonths(current, 1));
    },
    goToPreviousMonth: () => {
      setHoverDate(null);
      setDirection(-1);
      setVisibleMonth((current) => subMonths(current, 1));
    }
  };
}
