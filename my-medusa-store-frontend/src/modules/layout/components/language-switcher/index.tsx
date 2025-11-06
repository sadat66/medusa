"use client"

import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation"
import { getLocaleFromCountryCode, locales, type Locale } from "@lib/i18n"
import { useState } from "react"

const languageNames: Record<Locale, string> = {
  en: "English",
  bn: "বাংলা",
}

const LanguageSwitcher = () => {
  const params = useParams()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const countryCode = params?.countryCode as string | undefined
  
  // Get locale from query param first, then fall back to country code detection
  const langParam = searchParams?.get("lang") as Locale | null
  const currentLocale = langParam && locales.includes(langParam) 
    ? langParam 
    : getLocaleFromCountryCode(countryCode)
    
  const [isOpen, setIsOpen] = useState(false)

  const handleLanguageChange = (locale: Locale) => {
    setIsOpen(false)
    
    // Keep the same country code and path, just change the language query parameter
    const currentPath = pathname || ""
    const newSearchParams = new URLSearchParams(searchParams?.toString() || "")
    
    if (locale === getLocaleFromCountryCode(countryCode)) {
      // If switching to the default language for this country, remove lang param
      newSearchParams.delete("lang")
    } else {
      // Otherwise, set the lang parameter
      newSearchParams.set("lang", locale)
    }
    
    const queryString = newSearchParams.toString()
    const newUrl = queryString ? `${currentPath}?${queryString}` : currentPath
    
    router.push(newUrl)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-amber-50 transition-colors duration-200 text-amber-900 font-medium"
        aria-label="Change language"
      >
        <span className="text-sm">{languageNames[currentLocale]}</span>
        <span className="text-xs">▼</span>
      </button>
      
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg border border-amber-200 z-20 overflow-hidden">
            {locales.map((locale) => (
              <button
                key={locale}
                onClick={() => handleLanguageChange(locale)}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  currentLocale === locale
                    ? "bg-amber-50 text-amber-900 font-semibold"
                    : "text-amber-700 hover:bg-amber-50"
                }`}
              >
                {languageNames[locale]}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default LanguageSwitcher
