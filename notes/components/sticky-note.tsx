"use client";

import { useEffect, useRef, type DragEvent as ReactDragEvent } from "react";
import { motion } from "framer-motion";
import { Grip, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Note } from "@/lib/types";

type StickyNoteProps = {
  note: Note;
  onDelete: (id: string) => void;
  onMove: (draggedId: string, targetId: string) => void;
  onResize: (id: string, colSpan: number, rowSpan: number) => void;
};

const colorStyles = {
  yellow: "bg-[linear-gradient(180deg,#fff6b8_0%,#ffe88b_100%)] before:bg-amber-100/70",
  blue: "bg-[linear-gradient(180deg,#dff3ff_0%,#bfe3ff_100%)] before:bg-sky-100/80",
  green: "bg-[linear-gradient(180deg,#def8d9_0%,#bae7b4_100%)] before:bg-emerald-100/80",
  pink: "bg-[linear-gradient(180deg,#ffe0eb_0%,#ffc2d8_100%)] before:bg-rose-100/80"
} as const;

export function StickyNote({ note, onDelete, onMove, onResize }: StickyNoteProps) {
  const resizeStateRef = useRef<{
    startX: number;
    startY: number;
    colSpan: number;
    rowSpan: number;
  } | null>(null);

  useEffect(() => {
    return () => {
      resizeStateRef.current = null;
    };
  }, []);

  const startResize = (clientX: number, clientY: number) => {
    resizeStateRef.current = {
      startX: clientX,
      startY: clientY,
      colSpan: note.colSpan,
      rowSpan: note.rowSpan
    };

    const handleMove = (moveEvent: PointerEvent) => {
      const state = resizeStateRef.current;

      if (!state) {
        return;
      }

      const nextColSpan = state.colSpan + Math.round((moveEvent.clientX - state.startX) / 120);
      const nextRowSpan = state.rowSpan + Math.round((moveEvent.clientY - state.startY) / 120);
      onResize(note.id, nextColSpan, nextRowSpan);
    };

    const handleUp = () => {
      resizeStateRef.current = null;
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
  };

  const handleDragStart = (event: ReactDragEvent<HTMLElement>) => {
    event.dataTransfer.setData("text/plain", note.id);
    event.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (event: ReactDragEvent<HTMLElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (event: ReactDragEvent<HTMLElement>) => {
    event.preventDefault();
    const draggedId = event.dataTransfer.getData("text/plain");

    if (draggedId) {
      onMove(draggedId, note.id);
    }
  };

  return (
    <article
      draggable
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      style={{
        gridColumn: `span ${note.colSpan} / span ${note.colSpan}`,
        gridRow: `span ${note.rowSpan} / span ${note.rowSpan}`
      }}
    >
      <motion.div
        whileHover={{ y: -4, scale: 1.015 }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "group relative min-h-[180px] overflow-hidden rounded-[26px] p-4 shadow-[0_12px_24px_rgba(15,23,42,0.08),0_18px_30px_rgba(15,23,42,0.12)] transition-all duration-300",
          "before:absolute before:left-1/2 before:top-3 before:h-4 before:w-14 before:-translate-x-1/2 before:rounded-full before:blur-[1px]",
          note.rotation,
          colorStyles[note.color]
        )}
      >
        <div className="absolute inset-x-0 top-0 h-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.22),transparent)]" />
        <div className="relative flex h-full flex-col gap-4 pt-5">
          <div className="flex items-start justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/45 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600 shadow-[0_6px_14px_rgba(15,23,42,0.05)] transition-all duration-300">
              <Grip className="h-3.5 w-3.5" />
              Sticky note
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => onDelete(note.id)}
              className="rounded-full bg-white/60 p-2 text-slate-500 shadow-[0_8px_16px_rgba(15,23,42,0.06)] transition-all duration-300 hover:bg-white hover:text-rose-600"
              aria-label="Delete note"
            >
              <Trash2 className="h-4 w-4" />
            </motion.button>
          </div>

          <p className="flex-1 whitespace-pre-wrap text-sm leading-6 text-slate-700">{note.content}</p>

          <div className="flex items-end justify-between gap-3 text-xs text-slate-500">
            <span className="rounded-full bg-white/45 px-2.5 py-1 font-medium uppercase tracking-[0.14em] shadow-[0_6px_14px_rgba(15,23,42,0.05)] transition-all duration-300">
              Drag to reorder
            </span>
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onPointerDown={(event) => {
                event.preventDefault();
                event.stopPropagation();
                startResize(event.clientX, event.clientY);
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/55 text-slate-500 shadow-[0_8px_16px_rgba(15,23,42,0.06)] transition-all duration-300 hover:bg-white"
              aria-label="Resize note"
            >
              <span className="block h-3.5 w-3.5 rounded-sm border-b-2 border-r-2 border-current" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </article>
  );
}
