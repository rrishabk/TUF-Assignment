"use client";

import { useEffect, useMemo, useState } from "react";
import type { Note, NoteColor } from "@/lib/types";

const STORAGE_KEY = "momentum-planner-notes";
const rotations = ["rotate-[-1.5deg]", "rotate-[1.75deg]", "rotate-[-0.75deg]", "rotate-[1deg]"] as const;
const colorOrder: NoteColor[] = ["yellow", "blue", "green", "pink"];

function clampSpan(value: number): 1 | 2 {
  return value <= 1 ? 1 : 2;
}

function createNote(content: string, color: NoteColor, index: number): Note {
  return {
    id: crypto.randomUUID(),
    content,
    color,
    rotation: rotations[index % rotations.length],
    colSpan: 1,
    rowSpan: 1
  };
}

export function useNotes() {
  const [draft, setDraft] = useState("");
  const [activeColor, setActiveColor] = useState<NoteColor>("yellow");
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return;
    }

    try {
      const parsed = JSON.parse(stored) as Note[];
      setNotes(parsed);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    const value = draft.trim();

    if (!value) {
      return;
    }

    setNotes((current) => [createNote(value, activeColor, current.length), ...current]);
    setDraft("");
    setActiveColor((current) => colorOrder[(colorOrder.indexOf(current) + 1) % colorOrder.length]);
  };

  const removeNote = (id: string) => {
    setNotes((current) => current.filter((note) => note.id !== id));
  };

  const moveNote = (draggedId: string, targetId: string) => {
    if (draggedId === targetId) {
      return;
    }

    setNotes((current) => {
      const draggedIndex = current.findIndex((note) => note.id === draggedId);
      const targetIndex = current.findIndex((note) => note.id === targetId);

      if (draggedIndex === -1 || targetIndex === -1) {
        return current;
      }

      const next = [...current];
      const [dragged] = next.splice(draggedIndex, 1);
      next.splice(targetIndex, 0, dragged);
      return next;
    });
  };

  const resizeNote = (id: string, colSpan: number, rowSpan: number) => {
    setNotes((current) =>
      current.map((note) =>
        note.id === id
          ? {
              ...note,
              colSpan: clampSpan(colSpan),
              rowSpan: clampSpan(rowSpan)
            }
          : note
      )
    );
  };

  const colorChoices = useMemo(() => colorOrder, []);

  return {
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
  };
}
