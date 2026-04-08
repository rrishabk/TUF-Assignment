import { format } from "date-fns";

export function formatDisplayDate(date: Date) {
  return format(date, "EEEE, MMMM d");
}
