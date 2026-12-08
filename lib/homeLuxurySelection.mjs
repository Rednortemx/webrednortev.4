const calendar = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Monterrey', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function selectDailyLuxury(properties, now = new Date()) {
  const pool = properties.filter((p) => p?.imgs?.[0]);
  if (!pool.length) return [];
  const date = calendar.format(now);
  const day = Date.parse(date + 'T00:00:00Z') / 86400000;
  const size = Math.min(8, pool.length);
  // Walk the curated list in batches. With a small collection rotate the lead instead.
  const start = (day * (size === pool.length ? 1 : size)) % pool.length;
  return Array.from({ length: size }, (_, i) => pool[(start + i) % pool.length]);
}
