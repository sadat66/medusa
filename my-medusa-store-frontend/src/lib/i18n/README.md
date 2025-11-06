# Bengali Localization Setup

This directory contains the internationalization (i18n) setup for the storefront, supporting English and Bengali languages.

## Structure

```
src/lib/i18n/
├── translations/
│   ├── en.json    # English translations
│   └── bn.json    # Bengali translations
├── index.ts       # i18n utilities and configuration
└── README.md      # This file
```

## Usage

### In Client Components

Use the `useTranslation` hook:

```tsx
"use client"

import { useTranslation } from "@lib/hooks/use-translation"

export default function MyComponent() {
  const { t } = useTranslation()
  
  return (
    <div>
      <h1>{t("hero.title")}</h1>
      <p>{t("hero.subtitle")}</p>
    </div>
  )
}
```

### In Server Components

Use the `getTranslation` function directly:

```tsx
import { getLocaleFromCountryCode, getTranslation } from "@lib/i18n"
import { useParams } from "next/navigation"

export default async function MyServerComponent({ params }: { params: { countryCode: string } }) {
  const locale = getLocaleFromCountryCode(params.countryCode)
  const title = getTranslation(locale, "hero.title")
  
  return <h1>{title}</h1>
}
```

## Language Detection

The locale is automatically detected from the country code in the URL:
- `bd` (Bangladesh) → Bengali (`bn`)
- All other countries → English (`en`)

## Adding New Translations

1. Add the key to both `en.json` and `bn.json`
2. Use nested objects for organization (e.g., `cart.title`, `checkout.shippingAddress`)

Example:

```json
// en.json
{
  "mySection": {
    "title": "My Title",
    "description": "My Description"
  }
}

// bn.json
{
  "mySection": {
    "title": "আমার শিরোনাম",
    "description": "আমার বিবরণ"
  }
}
```

Then use: `t("mySection.title")`

## Language Switcher

The language switcher component is available at:
`src/modules/layout/components/language-switcher`

It's already integrated into the navigation header and automatically handles:
- Switching between English and Bengali
- Redirecting to appropriate country codes (bd for Bengali, us/default for English)
- Maintaining current page path
