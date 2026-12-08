import { defaultLocale, hasLocale, type Locale } from "./config";
import { en, type Dictionary } from "./en";
import { id } from "./id";
import { zh } from "./zh";

export const dictionaries: Record<Locale, Dictionary> = { id, en, zh };

export function getDictionary(locale: string): Dictionary {
  return dictionaries[hasLocale(locale) ? locale : defaultLocale];
}

export function interpolate(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    key in vars ? String(vars[key]) : match,
  );
}

export type { Dictionary };
export * from "./config";

export function localizePackageIncludes(slug: string, includes: string[], dictionary: Dictionary) {
  const tier = slug as keyof Dictionary["packageContent"];
  const original = en.packageContent[tier]?.includes;
  const translated = dictionary.packageContent[tier]?.includes;
  if (!original || !translated) return includes;
  return includes.map((item) => translated[original.indexOf(item)] ?? item);
}
