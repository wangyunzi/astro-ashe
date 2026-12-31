// Include the entire first day in Beijing. Clamp e.g. March 31 to February 28/29.
export function feedStart(now) {
  const offset = 8 * 60 * 60 * 1000;
  const local = new Date(now + offset);
  const year = local.getUTCFullYear();
  const month = local.getUTCMonth() - 1;
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return Date.UTC(year, month, Math.min(local.getUTCDate(), last)) - offset;
}
