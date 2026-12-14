import type { Language, MessageItem, PersonRecord } from "@/lib/types";
export { formatDateTime, formatNumber } from "./format-date.ts";

const officialRescueUrl = "https://ndrrma.gov.np/en/rescue";

export { officialRescueUrl };

/** Some API fields come back as a plain string or as a {en, ne?} bilingual object; always render a string. */
export function localizedText(value: string | { en: string; ne?: string }, language: Language) {
  if (typeof value === "string") return value;
  return language === "ne" ? value.ne || value.en : value.en;
}

export function countryKey(person: PersonRecord) {
  return person.country || person.nationality || "Unknown";
}

export function sentenceCase(value: string | null | undefined) {
  if (!value) return "";
  return value
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toLocaleUpperCase() + part.slice(1).toLocaleLowerCase())
    .join(" ");
}

export function extractMessages(raw: MessageItem[] | { results?: MessageItem[] }) {
  return Array.isArray(raw) ? raw : (raw.results ?? []);
}

export function messageText(message: MessageItem, language: Language) {
  const ne = message.message_ne || message.description_ne || message.content_ne || message.title_ne;
  const en = message.message || message.description || message.content || message.title;
  return String((language === "ne" ? ne || en : en || ne) || "");
}

export function interpolate(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (m, key) => (key in vars ? String(vars[key]) : m));
}
