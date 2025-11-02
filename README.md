# Medusa Monorepo

This is a monorepo containing both the Medusa backend and frontend applications.

## Structure

```
medusa/
├── my-medusa-store-backend/    # Medusa backend (API, admin, etc.)
├── my-medusa-store-frontend/   # Next.js frontend storefront
├── package.json                # Root workspace configuration
└── .gitignore                  # Root gitignore
```

## Environment Variables

Each project has its own `.env` file:
- `my-medusa-store-backend/.env` - Backend environment variables
- `my-medusa-store-frontend/.env` - Frontend environment variables

Make sure to configure both `.env` files with the appropriate values for your setup.

## Getting Started

### Install Dependencies

From the root directory:
```bash
npm install
```

This will install dependencies for both workspaces.

### Development

Run both services:
```bash
npm run dev
```

Or run individually:
```bash
# Backend only
npm run dev:backend

# Frontend only
npm run dev:frontend
```

### Building

Build both projects:
```bash
npm run build
```

Or build individually:
```bash
npm run build:backend
npm run build:frontend
```

## Workspaces

This monorepo uses npm workspaces to manage dependencies. Each workspace has its own `package.json` and `node_modules` directory.

## Migration Notes

- Both projects maintain their separate `.env` files - configure them individually
- Each workspace has its own dependencies and build configurations
- The root `package.json` provides convenient scripts to run both projects together

