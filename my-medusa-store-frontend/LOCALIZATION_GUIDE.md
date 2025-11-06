# Bengali Localization Guide

This guide explains how to use the Bengali (বাংলা) language localization in your Medusa storefront.

## ✅ What's Been Set Up

1. **Translation Files**: Created English (`en.json`) and Bengali (`bn.json`) translation files
2. **i18n Utilities**: Set up translation helper functions
3. **Language Switcher**: Added a language switcher component in the navigation
4. **Auto-detection**: Automatically detects Bengali when country code is `bd` (Bangladesh)

## 🚀 How It Works

### Automatic Language Detection

The system automatically detects the language based on the country code in the URL:
- `/bd/*` → Bengali (বাংলা)
- All other routes → English

### Using Translations in Components

#### For Client Components:

```tsx
"use client"

import { useTranslation } from "@lib/hooks/use-translation"

export default function MyComponent() {
  const { t } = useTranslation()
  
  return (
    <div>
      <h1>{t("hero.title")}</h1>
      <button>{t("common.shop")}</button>
    </div>
  )
}
```

#### For Server Components:

```tsx
import { getLocaleFromCountryCode, getTranslation } from "@lib/i18n"

export default async function MyServerComponent({ 
  params 
}: { 
  params: { countryCode: string } 
}) {
  const locale = getLocaleFromCountryCode(params.countryCode)
  const title = getTranslation(locale, "hero.title")
  
  return <h1>{title}</h1>
}
```

## 📝 Adding More Translations

1. **Open the translation files**:
   - `src/lib/i18n/translations/en.json` (English)
   - `src/lib/i18n/translations/bn.json` (Bengali)

2. **Add your new translation key** to both files:

```json
// en.json
{
  "products": {
    "addToCart": "Add to Cart",
    "outOfStock": "Out of Stock"
  }
}

// bn.json
{
  "products": {
    "addToCart": "কার্টে যোগ করুন",
    "outOfStock": "স্টকে নেই"
  }
}
```

3. **Use it in your component**:
```tsx
const { t } = useTranslation()
<button>{t("products.addToCart")}</button>
```

## 🌐 Language Switcher

The language switcher is already added to the navigation header. Users can click on the current language (English/বাংলা) to switch languages.

- **Switching to Bengali**: Redirects to `/bd` route
- **Switching to English**: Redirects to default region (usually `/us`)

## 📍 Available Translation Keys

The following sections are already translated:

- `common.*` - Common UI elements (Shop, Cart, Account, etc.)
- `hero.*` - Hero section text
- `cart.*` - Cart page translations
- `checkout.*` - Checkout page translations
- `footer.*` - Footer content
- `account.*` - Account page translations
- `order.*` - Order page translations

## 🔧 Customization

### Change Default Language

Edit `src/lib/i18n/index.ts`:
```ts
export const defaultLocale: Locale = "bn" // Change to "bn" for Bengali default
```

### Add More Languages

1. Create a new translation file: `src/lib/i18n/translations/hi.json` (for Hindi, etc.)
2. Update the `Locale` type and `translations` object in `src/lib/i18n/index.ts`
3. Update the language switcher in `src/modules/layout/components/language-switcher/index.tsx`

### Map Different Country Codes to Bengali

Edit `src/lib/i18n/index.ts`:
```ts
const bengaliRegions = ["bd", "in-bn", "in-wb"] // Add West Bengal, etc.
```

## 📖 Example: Converting a Component

**Before:**
```tsx
<h1>Shop Now</h1>
<p>Discover our products</p>
```

**After:**
```tsx
"use client"
import { useTranslation } from "@lib/hooks/use-translation"

export default function Component() {
  const { t } = useTranslation()
  
  return (
    <>
      <h1>{t("common.shop")}</h1>
      <p>{t("hero.subtitle")}</p>
    </>
  )
}
```

## 🎯 Testing

1. Visit `http://localhost:8000/bd` - Should show Bengali
2. Visit `http://localhost:8000/us` - Should show English
3. Click the language switcher in the header to toggle languages

## ⚠️ Important Notes

- Always add translations to **both** `en.json` and `bn.json`
- Use nested keys for organization (e.g., `cart.title` not `cartTitle`)
- The translation system falls back to English if a key is missing
- Server components need to pass `params.countryCode` to detect locale

## 📚 Additional Resources

- Translation files: `src/lib/i18n/translations/`
- i18n utilities: `src/lib/i18n/index.ts`
- Translation hook: `src/lib/hooks/use-translation.tsx`
- Language switcher: `src/modules/layout/components/language-switcher/`
