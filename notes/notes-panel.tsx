"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import type { NoteColor } from "@/lib/types";
import { useNotes } from "@/hooks/use-notes";
import { StickyNote } from "@/notes/components/sticky-note";

const colorSwatches: Record<NoteColor, string> = {
  yellow: "bg-[#ffe88b]",
  blue: "bg-[#bfe3ff]",
  green: "bg-[#bae7b4]",
  pink: "bg-[#ffc2d8]"
};

export function NotesPanel() {
  const {
    draft,
    activeColor,
    colorChoices,
    notes,
    setDraft,
    setActiveColor,
    addNote,
    removeNote,
    moveNote,
    resizeNote
  } = useNotes();

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-3xl border border-white/60 bg-[linear-gradient(180deg,rgba(255,248,220,0.68),rgba(255,255,255,0.34))] p-4 shadow-[0_18px_40px_rgba(15,23,42,0.08),0_28px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-500 sm:p-5 lg:flex lg:h-full lg:flex-col"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.55),transparent_24%),radial-gradient(circle_at_bottom_right,var(--accent-light),transparent_28%)]" />
      <div className="absolute -right-8 top-12 h-24 w-24 rounded-full blur-2xl" style={{ backgroundColor: "var(--accent-light)" }} />
      <div className="relative flex h-full flex-col">
        <div className="mb-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.28em]" style={{ color: "var(--accent)" }}>
            Sticky Board
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-900">
            Notes pinned beside the month
          </h2>
          <p className="text-sm leading-6 text-slate-600">
            Add colorful paper notes, drag them around the board, resize them, and keep everything saved in local storage.
          </p>
        </div>

        <form
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            addNote();
          }}
        >
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Pin a reminder, shopping list, or weekend plan..."
            rows={4}
            className="w-full resize-none rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm text-slate-700 outline-none backdrop-blur transition-all duration-300 placeholder:text-slate-400 focus:scale-[1.01] focus:bg-white focus:shadow-[0_10px_24px_rgba(15,23,42,0.08)]"
            style={{ borderColor: "var(--accent-light)" }}
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {colorChoices.map((color) => (
                <motion.button
                  key={color}
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setActiveColor(color)}
                  className={cn(
                    "h-9 w-9 rounded-full border-2 shadow-[0_8px_18px_rgba(15,23,42,0.08)] transition-all duration-300",
                    colorSwatches[color],
                    activeColor === color ? "scale-105" : "border-white/80"
                  )}
                  style={activeColor === color ? { borderColor: "var(--accent)" } : undefined}
                  aria-label={`Select ${color} note color`}
                />
              ))}
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium text-white shadow-lg transition-all duration-300"
              style={{
                backgroundColor: "var(--accent)",
                boxShadow: "0 14px 28px var(--accent-light)"
              }}
            >
              <Plus className="h-4 w-4" />
              Add note
            </motion.button>
          </div>
        </form>

        <div className="mt-6 flex-1 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Pinned notes</h3>
            <span className="rounded-full bg-white/70 px-3 py-1 text-sm text-slate-500 shadow-[0_6px_16px_rgba(15,23,42,0.06)]">
              {notes.length} items
            </span>
          </div>

          {notes.length ? (
            <div className="grid auto-rows-[180px] grid-cols-2 gap-4 xl:grid-cols-3">
              {notes.map((note) => (
                <StickyNote
                  key={note.id}
                  note={note}
                  onDelete={removeNote}
                  onMove={moveNote}
                  onResize={resizeNote}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-[26px] border border-dashed border-white/80 bg-white/50 p-5 text-sm leading-6 text-slate-500 shadow-[0_12px_26px_rgba(15,23,42,0.06)] transition-all duration-300">
              No notes yet. Add one above and it will land here like a pinned sticky.
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
