"use client"

import { useParams, useSearchParams } from "next/navigation"
import { useMemo } from "react"
import { getLocaleFromCountryCode, getTranslation, locales, type Locale } from "../i18n"

/**
 * Hook to get translations based on current locale
 * Checks query parameter first, then falls back to countryCode detection
 */
export function useTranslation() {
  const params = useParams()
  const searchParams = useSearchParams()
  const countryCode = params?.countryCode as string | undefined
  
  const locale = useMemo(() => {
    // Check for lang query parameter first
    const langParam = searchParams?.get("lang") as Locale | null
    if (langParam && locales.includes(langParam)) {
      return langParam
    }
    // Fall back to country code detection
    return getLocaleFromCountryCode(countryCode)
  }, [countryCode, searchParams])

  const t = useMemo(() => {
    return (key: string): string => {
      return getTranslation(locale, key)
    }
  }, [locale])

  return {
    t,
    locale,
    countryCode,
  }
}
