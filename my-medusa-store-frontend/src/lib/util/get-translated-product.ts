import { HttpTypes } from "@medusajs/types"
import { getLocaleFromCountryCode, getTranslation, locales, type Locale } from "../i18n"

/**
 * Get translated product field (title or description)
 * Falls back to original value if translation not found
 */
export function getTranslatedProductField(
  product: HttpTypes.StoreProduct,
  field: "title" | "description",
  locale: Locale
): string {
  if (!product?.handle) {
    return product?.[field] || ""
  }

  // Try to get translation from JSON files
  const translationKey = `products.${product.handle}.${field}`
  const translated = getTranslation(locale, translationKey)

  // If translation exists and is different from the key, use it
  if (translated && translated !== translationKey) {
    return translated
  }

  // Fallback to original product field
  return product[field] || ""
}

/**
 * Get translated product title
 */
export function getTranslatedProductTitle(
  product: HttpTypes.StoreProduct,
  locale: Locale
): string {
  return getTranslatedProductField(product, "title", locale)
}

/**
 * Get translated product description
 */
export function getTranslatedProductDescription(
  product: HttpTypes.StoreProduct,
  locale: Locale
): string {
  return getTranslatedProductField(product, "description", locale)
}

/**
 * Get locale from country code and optional query param (for server components)
 */
export function getLocaleFromParams(
  countryCode?: string,
  langParam?: string | null
): Locale {
  // Check query param first (for language switching)
  if (langParam && locales.includes(langParam as Locale)) {
    return langParam as Locale
  }
  
  // Fall back to country code detection
  return getLocaleFromCountryCode(countryCode)
}

/**
 * Get translated product with locale from country code
 */
export function getTranslatedProduct(
  product: HttpTypes.StoreProduct,
  countryCode?: string,
  langParam?: string | null
): {
  title: string
  description: string
  locale: Locale
} {
  const locale = getLocaleFromParams(countryCode, langParam)
  
  return {
    title: getTranslatedProductTitle(product, locale),
    description: getTranslatedProductDescription(product, locale),
    locale,
  }
}

