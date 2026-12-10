export function fold(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

export function nameKey(name: string) {
  return fold(name).trim().replace(/\s+/g, " ");
}

export function czCount(count: number, one: string, few: string, many: string) {
  if (count === 1) return `${count} ${one}`;
  if (count >= 2 && count <= 4) return `${count} ${few}`;
  return `${count} ${many}`;
}

export function countdown(target: number, now = Date.now()) {
  const delta = target - now;
  if (delta <= 0) return "Lístky jsou zavřené";
  const minutesTotal = Math.max(1, Math.round(delta / 60000));
  const days = Math.floor(minutesTotal / (60 * 24));
  const hours = Math.floor((minutesTotal - days * 24 * 60) / 60);
  const minutes = minutesTotal % 60;
  if (days > 0) {
    return `ještě ${czCount(days, "den", "dny", "dní")} a ${czCount(hours, "hodina", "hodiny", "hodin")}`;
  }
  if (hours > 0) {
    return `ještě ${czCount(hours, "hodina", "hodiny", "hodin")} a ${czCount(minutes, "minuta", "minuty", "minut")}`;
  }
  return `ještě ${czCount(minutes, "minuta", "minuty", "minut")}`;
}

export function whenLabel(iso: string) {
  return new Intl.DateTimeFormat("cs-CZ", {
    timeZone: "Europe/Prague",
    day: "numeric",
    month: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

const PARTICLES = new Set(["van", "von", "de", "den", "der", "da", "di"]);

export function initials(name: string) {
  const parts = name
    .split(/\s+/)
    .filter((part) => !PARTICLES.has(fold(part).replace(/['’]/g, "")));
  const first = parts[0]?.[0] ?? "?";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return `${first}${last}`.toLocaleUpperCase("cs");
}

export function humanError(error: unknown) {
  const message = error instanceof Error ? error.message : "Něco se zaseklo.";
  if (/row-level security|permission denied/i.test(message)) {
    return "Tabule zápis odmítla. Lístky už jsou možná zavřené.";
  }
  if (/invalid api key|apikey|jwt/i.test(message)) return "Supabase klíč neprošel.";
  if (/fetch|network|failed/i.test(message)) return "Tabule teď nejde načíst. Zkus to znovu.";
  return message;
}
