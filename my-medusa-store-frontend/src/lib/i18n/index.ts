import enTranslations from "./translations/en.json"
import bnTranslations from "./translations/bn.json"

export type Locale = "en" | "bn"

export const locales: Locale[] = ["en", "bn"]
export const defaultLocale: Locale = "en"

export const translations = {
  en: enTranslations,
  bn: bnTranslations,
} as const

export type TranslationKeys = typeof enTranslations

/**
 * Get translation value by key path
 * @param locale - The locale to use
 * @param key - The translation key (e.g., "hero.title" or "common.cart")
 * @returns The translated string or the key if not found
 */
export function getTranslation(
  locale: Locale,
  key: string
): string {
  const keys = key.split(".")
  let value: any = translations[locale] || translations[defaultLocale]

  for (const k of keys) {
    if (value && typeof value === "object" && k in value) {
      value = value[k as keyof typeof value]
    } else {
      // Fallback to English if key not found
      value = translations[defaultLocale]
      for (const fallbackKey of keys) {
        if (value && typeof value === "object" && fallbackKey in value) {
          value = value[fallbackKey as keyof typeof value]
        } else {
          return key // Return key if translation not found
        }
      }
      break
    }
  }

  return typeof value === "string" ? value : key
}

/**
 * Get current locale from country code
 * Maps country codes to languages
 */
export function getLocaleFromCountryCode(countryCode?: string): Locale {
  // Map Bangladesh and other Bengali-speaking regions to Bengali
  const bengaliRegions = ["bd", "in-bn"]
  
  if (countryCode && bengaliRegions.includes(countryCode.toLowerCase())) {
    return "bn"
  }
  
  return defaultLocale
}
