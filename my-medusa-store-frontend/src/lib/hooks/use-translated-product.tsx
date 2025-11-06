"use client"

import { HttpTypes } from "@medusajs/types"
import { useTranslation } from "./use-translation"
import { getTranslatedProductField } from "../util/get-translated-product"

/**
 * Hook to get translated product fields in client components
 * Uses the current locale from query params and country code
 */
export function useTranslatedProduct(product: HttpTypes.StoreProduct) {
  const { locale } = useTranslation()

  return {
    title: getTranslatedProductField(product, "title", locale),
    description: getTranslatedProductField(product, "description", locale),
    locale,
  }
}

