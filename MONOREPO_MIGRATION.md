# Monorepo Migration Guide

## What Has Been Done

✅ Created root `.gitignore` (combines both projects' ignore rules)  
✅ Created root `package.json` with workspace configuration  
✅ Initialized git repository in root directory  
✅ Created README.md with monorepo documentation  

## Next Steps (Important!)

### 1. Remove Nested Git Repositories (Optional)

Currently, you have **three** git repositories:
- Root repository (newly created) ✓
- `my-medusa-store-backend/.git` (old repository)
- `my-medusa-store-frontend/.git` (old repository)

**Option A: Start Fresh (Recommended if you don't need old commit history)**
```powershell
# Remove nested git repos
Remove-Item -Recurse -Force my-medusa-store-backend\.git
Remove-Item -Recurse -Force my-medusa-store-frontend\.git

# Add all files to root repo
git add .
git commit -m "Initial monorepo commit"
```

**Option B: Preserve Git History (More complex)**
If you want to keep the commit history from both repositories, you'll need to:
1. Use `git subtree` or `git merge` to combine the histories
2. This requires more advanced git operations

For now, we recommend Option A unless you specifically need the old commit history.

### 2. Configure Environment Variables

Make sure both `.env` files exist and are properly configured:
- `my-medusa-store-backend/.env`
- `my-medusa-store-frontend/.env`

These files are already ignored by `.gitignore`, so they won't be committed to git.

### 3. Install Dependencies

```bash
npm install
```

This will install dependencies for both workspaces.

### 4. Test the Setup

```bash
# Test backend
npm run dev:backend

# Test frontend (in another terminal)
npm run dev:frontend
```

## Current Structure

```
medusa/
├── .git/                          # Root git repository
├── .gitignore                     # Combined gitignore
├── package.json                   # Workspace configuration
├── README.md                      # Documentation
├── MONOREPO_MIGRATION.md          # This file
├── my-medusa-store-backend/
│   ├── .git/                      # ⚠️ OLD - Remove if starting fresh
│   ├── .env                       # Backend environment variables
│   └── package.json
└── my-medusa-store-frontend/
    ├── .git/                      # ⚠️ OLD - Remove if starting fresh
    ├── .env                       # Frontend environment variables
    └── package.json
```

## Notes

- Both `.env` files remain separate and are ignored by git
- Each project maintains its own dependencies and build configuration
- Root `package.json` provides convenient scripts to run both projects
- You can still run commands directly in each workspace directory

