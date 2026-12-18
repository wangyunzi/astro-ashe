export function friendSiteKey(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    return `${url.host.replace(/^www\./, "")}${url.pathname.replace(/\/+$/, "")}`;
  } catch {
    return "";
  }
}

export function recordFriendActivity(activity, key, date, now = Date.now()) {
  const published = Date.parse(date ?? "");
  if (key && Number.isFinite(published) && published <= now && published > (activity.get(key) ?? -Infinity)) {
    activity.set(key, published);
  }
}

export function readFriendActivity(cache, now = Date.now()) {
  const activity = new Map();
  for (const [key, date] of Object.entries(cache.latestBySite ?? {})) {
    recordFriendActivity(activity, key, date, now);
  }
  for (const item of cache.items) {
    recordFriendActivity(activity, friendSiteKey(item.sourceUrl), item.date, now);
  }
  return activity;
}

export function recentFriendCutoff(now = Date.now(), months = 3) {
  const offset = 8 * 60 * 60 * 1000;
  const local = new Date(now + offset);
  const year = local.getUTCFullYear();
  const month = local.getUTCMonth() - months;
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return Date.UTC(year, month, Math.min(local.getUTCDate(), lastDay)) - offset;
}
