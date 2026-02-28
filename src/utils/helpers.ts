import { format, isToday, isTomorrow, isPast, parseISO } from 'date-fns';

export function formatDueDate(dateStr: string): string {
  const date = parseISO(dateStr);
  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  return format(date, 'MMM d, yyyy');
}

export function isDueSoon(dateStr: string): boolean {
  const date = parseISO(dateStr);
  const diff = date.getTime() - Date.now();
  return diff >= 0 && diff <= 2 * 24 * 60 * 60 * 1000;
}

export function isOverdue(dateStr: string): boolean {
  const date = parseISO(dateStr);
  return isPast(date) && !isToday(date);
}

export function parseTags(input: string): string[] {
  return input
    .split(',')
    .map((t) => t.trim())
    .filter((t) => t.length > 0);
}
