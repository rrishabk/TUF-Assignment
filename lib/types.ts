export type CalendarDay = {
  key: string;
  date: Date;
  label: string;
  meta: string;
  isToday: boolean;
  isCurrentMonth: boolean;
};

export type DateRange = {
  start: Date | null;
  end: Date | null;
};

export type NoteColor = "yellow" | "blue" | "green" | "pink";

export type Note = {
  id: string;
  content: string;
  color: NoteColor;
  rotation: string;
  colSpan: 1 | 2;
  rowSpan: 1 | 2;
};
