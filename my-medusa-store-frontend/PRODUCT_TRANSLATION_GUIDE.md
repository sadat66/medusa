# Product Translation Guide

This guide explains how to translate product names, descriptions, and prices (display) from English to Bangla (Bengali) using the existing language switcher system.

## ✅ What's Been Implemented

1. **Translation Utility Functions**: Created utilities to get translated product fields
2. **Client Hook**: Added `useTranslatedProduct` hook for client components
3. **Component Updates**: Updated all product display components to use translations
4. **Translation File Structure**: Added products section to translation JSON files

## 🚀 How It Works

### Translation File Structure

Product translations are stored in the translation JSON files, keyed by product handle:

**File**: `src/lib/i18n/translations/en.json`
```json
{
  "products": {
    "your-product-handle": {
      "title": "Product Title in English",
      "description": "Product description in English"
    }
  }
}
```

**File**: `src/lib/i18n/translations/bn.json`
```json
{
  "products": {
    "your-product-handle": {
      "title": "পণ্যের শিরোনাম বাংলায়",
      "description": "পণ্যের বিবরণ বাংলায়"
    }
  }
}
```

### How Translations Are Applied

1. **Client Components** (like `ProductInfo`): Use the `useTranslatedProduct` hook which automatically detects the current locale from query params and country code
2. **Server Components** (like `ProductPreview`): Use the `getTranslatedProduct` utility function with countryCode

### Automatic Language Detection

The system works with your existing language switcher:
- When language is switched via the switcher (`?lang=bn`), client components update immediately
- Server components use country code to determine locale (e.g., `bd` → Bengali)
- Falls back to original English product data if translation is not found

## 📝 Adding Product Translations

### Step 1: Find Your Product Handle

1. Go to your Medusa admin panel
2. Find the product you want to translate
3. Note the product's **handle** (e.g., `pure-honey-500g`)

### Step 2: Add Translation to JSON Files

Add the translation to both `en.json` and `bn.json`:

**en.json**:
```json
{
  "products": {
    "pure-honey-500g": {
      "title": "Pure Honey 500g",
      "description": "Premium quality pure honey from natural beehives"
    }
  }
}
```

**bn.json**:
```json
{
  "products": {
    "pure-honey-500g": {
      "title": "খাঁটি মধু ৫০০ গ্রাম",
      "description": "প্রাকৃতিক মৌচাক থেকে প্রিমিয়াম কোয়ালিটির খাঁটি মধু"
    }
  }
}
```

### Step 3: Test

1. Visit your store with English locale: `/us` or `/us?lang=en`
2. Switch to Bangla: Click language switcher or visit `/bd` or `/us?lang=bn`
3. Product title and description should now display in Bangla

## 🔧 Technical Details

### For Developers

**Client Components** (use hook):
```tsx
"use client"
import { useTranslatedProduct } from "@lib/hooks/use-translated-product"

const MyComponent = ({ product }) => {
  const { title, description } = useTranslatedProduct(product)
  return <div>{title}</div>
}
```

**Server Components** (use utility):
```tsx
import { getTranslatedProduct } from "@lib/util/get-translated-product"

const MyServerComponent = ({ product, countryCode }) => {
  const { title, description } = getTranslatedProduct(product, countryCode)
  return <div>{title}</div>
}
```

### Components Updated

✅ `ProductPreview` - Product cards in listings
✅ `ProductInfo` - Product title and description on product page
✅ `MobileActions` - Mobile product actions
✅ Product page metadata - SEO titles and descriptions

## 💰 Price Display

**Note**: Prices are automatically formatted based on currency and region. The currency code and formatting remain the same, but you can add custom formatting if needed. The price values themselves come from the backend and are not translated (as they are numbers).

## 🎯 Best Practices

1. **Always add translations to both files**: Keep `en.json` and `bn.json` in sync
2. **Use product handles as keys**: This ensures consistency with your backend
3. **Fallback behavior**: If a translation is missing, the original English text is shown
4. **Test both languages**: Verify translations work when switching between languages

## 📍 Where Product Translations Are Used

- Product listing pages (`/store`)
- Homepage featured products
- Product detail pages (`/products/[handle]`)
- Related products section
- Mobile product actions
- Product metadata (SEO)

## ❓ Troubleshooting

**Translation not showing?**
1. Check that the product handle in JSON matches exactly (case-sensitive)
2. Verify the translation key format: `products.{handle}.title` or `products.{handle}.description`
3. Clear browser cache and reload
4. Check browser console for any errors

**Language not switching?**
1. Ensure you're using the language switcher or URL parameter `?lang=bn`
2. For server components, verify countryCode is being passed correctly
3. Check that locale detection is working in your region

