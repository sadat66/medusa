"use client"

import { useTranslation } from "@lib/hooks/use-translation"

export default function FooterSectionHeader({ 
  icon, 
  translationKey 
}: { 
  icon: string
  translationKey: string 
}) {
  const { t } = useTranslation()

  return (
    <span className="txt-small-plus text-amber-900 font-bold flex items-center gap-2">
      <span className="text-lg">{icon}</span>
      {t(translationKey)}
    </span>
  )
}
