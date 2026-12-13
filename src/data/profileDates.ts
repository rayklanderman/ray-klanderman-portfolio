/** Preserve the precision of an evidence date and format it without time-zone shifts. */
export function formatProfileDate(value: string, locale: string): string {
  if (value.length === 4) return value;
  const date = new Date(value.length === 7 ? `${value}-01T00:00:00Z` : `${value}T00:00:00Z`);
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    ...(value.length > 7 && { day: 'numeric' }),
    timeZone: 'UTC',
  }).format(date);
}

export function formatProfileRange(start: string, end: string, locale: string): string {
  return `${formatProfileDate(start, locale)} – ${formatProfileDate(end, locale)}`;
}
