# Default Region Changed to Bangladesh (BD)

## What Was Changed

Updated the default region in the frontend from "us" (United States) to "bd" (Bangladesh).

### Files Modified:
1. `src/middleware.ts` - Line 6: Changed default from "us" to "bd"
2. `src/lib/data/regions.ts` - Line 60: Changed fallback from "us" to "bd"

## What This Means

Now when you:
- Visit the homepage at `http://localhost:8000/`
- Visit any path without a country code
- The site doesn't detect a specific country

You will be **automatically redirected to Bangladesh (bd)** instead of United States.

## URLs

- `http://localhost:8000/` → redirects to `http://localhost:8000/bd` (Bangladesh)
- `http://localhost:8000/dk` → Denmark (still works)
- `http://localhost:8000/eu` → Europe (still works)
- `http://localhost:8000/bd` → Bangladesh (now the default)

## To Apply Changes

**Restart your Next.js frontend server:**
1. Stop the current server (Ctrl+C)
2. Start it again: `npm run dev`

## Override via Environment Variable

If you want to override the default via environment variable, add to your `.env.local`:

```env
NEXT_PUBLIC_DEFAULT_REGION=bd
```

This way you can change it without modifying code.

