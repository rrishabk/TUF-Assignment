"use client";

import { useState } from "react";
import { HeroSection } from "@/hero/hero-section";
import { CalendarPanel } from "@/calendar/calendar-panel";
import { NotesPanel } from "@/notes/notes-panel";
import { useCalendar } from "@/hooks/use-calendar";
import { useMounted } from "@/hooks/use-mounted";

function AppShellSkeleton() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8efe4_0%,#efe8dd_45%,#e7ecf4_100%)] px-4 py-4 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="grid gap-6 lg:min-h-[calc(100vh-2rem)] lg:grid-cols-[0.82fr_1.18fr]">
          <div className="order-3 overflow-hidden rounded-3xl border border-white/60 bg-white/30 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:order-1">
            <div className="space-y-4 animate-pulse">
              <div className="h-4 w-24 rounded-full bg-white/70" />
              <div className="h-10 w-3/4 rounded-2xl bg-white/70" />
              <div className="h-24 rounded-3xl bg-white/60" />
              <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
                <div className="h-40 rounded-[26px] bg-white/70" />
                <div className="h-40 rounded-[26px] bg-white/65" />
                <div className="hidden h-40 rounded-[26px] bg-white/60 xl:block" />
              </div>
            </div>
          </div>
          <div className="order-1 space-y-6 lg:order-2">
            <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/25 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
              <div className="space-y-4 animate-pulse">
                <div className="h-6 w-32 rounded-full bg-white/60" />
                <div className="h-16 w-1/2 rounded-3xl bg-white/65" />
                <div className="h-56 rounded-[28px] bg-white/55" />
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/25 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
              <div className="space-y-4 animate-pulse">
                <div className="h-12 rounded-[24px] bg-white/65" />
                <div className="grid grid-cols-7 gap-2">
                  <div className="h-16 rounded-2xl bg-white/60" />
                  <div className="h-16 rounded-2xl bg-white/60" />
                  <div className="h-16 rounded-2xl bg-white/60" />
                  <div className="h-16 rounded-2xl bg-white/60" />
                  <div className="h-16 rounded-2xl bg-white/60" />
                  <div className="h-16 rounded-2xl bg-white/60" />
                  <div className="h-16 rounded-2xl bg-white/60" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export function AppShell() {
  const mounted = useMounted();
  const calendar = useCalendar();
  const [accent, setAccent] = useState({
    accent: "#60a5fa",
    accentLight: "rgba(96, 165, 250, 0.22)"
  });

  if (!mounted) {
    return <AppShellSkeleton />;
  }

  return (
    <main
      className="min-h-screen bg-[linear-gradient(180deg,#f8efe4_0%,#efe8dd_45%,#e7ecf4_100%)] px-4 py-4 text-slate-900 sm:px-6 lg:px-8"
      style={{
        ["--accent" as string]: accent.accent,
        ["--accent-light" as string]: accent.accentLight
      }}
    >
      <div className="mx-auto max-w-7xl">
        <section className="grid gap-6 lg:min-h-[calc(100vh-2rem)] lg:grid-cols-[0.82fr_1.18fr]">
          <div className="order-3 lg:order-1">
            <NotesPanel />
          </div>
          <div className="order-1 space-y-6 lg:order-2">
            <HeroSection
              monthKey={calendar.monthKey}
              monthName={calendar.monthName}
              monthShort={calendar.monthShort}
              dayLabel={calendar.dayLabel}
              direction={calendar.direction}
              onAccentChange={setAccent}
            />
            <CalendarPanel
              monthKey={calendar.monthKey}
              monthLabel={calendar.monthLabel}
              weekdayLabels={calendar.weekdayLabels}
              days={calendar.days}
              selectedDate={calendar.selectedDate}
              selectedLabel={calendar.selectedLabel}
              selection={calendar.selection}
              previewRange={calendar.previewRange}
              isDragging={calendar.isDragging}
              direction={calendar.direction}
              onNext={calendar.goToNextMonth}
              onPrevious={calendar.goToPreviousMonth}
              onSelect={calendar.selectDate}
              onDragStart={calendar.beginDragSelection}
              onDragMove={calendar.updateDragSelection}
              onDragEnd={calendar.commitDragSelection}
              onHoverPreview={calendar.previewHoverRange}
              onMoveFocus={calendar.moveFocusDate}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
