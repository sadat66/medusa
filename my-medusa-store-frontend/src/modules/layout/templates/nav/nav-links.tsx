"use client"

import { useTranslation } from "@lib/hooks/use-translation"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function NavLinks({ showAccount }: { showAccount?: boolean }) {
  const { t } = useTranslation()

  return (
    <>
      <LocalizedClientLink
        className="hover:text-amber-600 transition-colors duration-200 font-medium relative group"
        href="/store"
      >
        {t("common.store")}
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full"></span>
      </LocalizedClientLink>
      <LocalizedClientLink
        className="hover:text-amber-600 transition-colors duration-200 font-medium relative group"
        href="/collections"
      >
        {t("common.collections")}
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full"></span>
      </LocalizedClientLink>
      {showAccount && (
        <LocalizedClientLink
          className="hover:text-amber-700 transition-colors duration-200 font-medium relative group flex items-center gap-2"
          href="/account"
          data-testid="nav-account-link"
        >
          <span className="text-lg">👤</span>
          <span>{t("common.account")}</span>
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full"></span>
        </LocalizedClientLink>
      )}
    </>
  )
}
