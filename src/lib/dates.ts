/** "Apr 2026". UTC so dates from frontmatter don't shift by timezone. */
export function formatMonthYear(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

/** "Jun 2025 – Aug 2025" or "Jun 2025 – Present". */
export function formatRange(start: Date, end?: Date): string {
  return `${formatMonthYear(start)} – ${end ? formatMonthYear(end) : 'Present'}`;
}
