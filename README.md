# Savory & Sweet: Recipe Catalog

A frontend-only recipe catalog built with **React + TypeScript + Tailwind CSS** (Vite) and **React Router**.

## Features

- Multi-page routing: Home, Recipes, Recipe detail, Categories, Favorites, About, 404
- Search, category, difficulty and sort filters, stored in the URL (`/recipes?q=chicken&category=mains`)
- Recipe detail with a servings scaler (ingredient quantities recalculate), ingredient checklist and step tracker
- Favorites saved to `localStorage` through React Context
- Fully responsive layout styled only with Tailwind CSS
- No hardcoded copy in components: all text comes from `src/data/content.ts`, and all recipes come from typed model classes

## Run the project

### 1. Prerequisites

- Install [Node.js](https://nodejs.org/) 18 or newer (npm is included).
- Download or clone this project and open the `recipe-catalog` folder.

### 2. Install dependencies

Open a terminal in the project folder (the folder containing `package.json`) and run:

```text
npm install
```

If PowerShell reports that `npm.ps1 cannot be loaded because running scripts is disabled`, use `npm.cmd` instead:

```text
npm.cmd install
```

You can also run the commands from Command Prompt (`cmd.exe`), where the same `npm` commands are normally available:

```text
npm install
```

### 3. Start the development server

PowerShell or Command Prompt:

```text
npm run dev
```

Or, if PowerShell blocks `npm.ps1`:

```text
npm.cmd run dev
```

Vite will print a local address, usually `http://localhost:5173/`. Open that address in a browser.

To stop the server, press `Ctrl+C` in the terminal.

### PowerShell execution policy workaround

The execution-policy error does not require changing project files. A temporary workaround for the current terminal session is:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
npm run dev
```

To make current-user scripts allowed persistently (when permitted by your organization):

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Close and reopen the terminal afterward. If the command is blocked by an organization-managed policy, use `npm.cmd` or Command Prompt instead.

### Available commands

Run these from the project folder.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |

PowerShell users who encounter the script-policy error can prefix these with `npm.cmd`, for example `npm.cmd run build`.

## Project structure

```
src/
├── models/            Class structure: Recipe, Ingredient, Category + shared types
├── data/              Data and copy
│   ├── recipes.ts       Recipe objects (add new recipes here)
│   ├── categories.ts    Category objects
│   └── content.ts       Every piece of UI text
├── services/          recipeService: search, lookup and stats over the data
├── context/           FavoritesContext (global favorites state)
├── hooks/             useLocalStorage, useRecipeFilters, useDocumentTitle
├── config/            routes.ts (paths) and theme.ts (shared Tailwind class sets)
├── utils/             format.ts (quantities and durations)
├── components/
│   ├── layout/          Navbar, Footer, Layout, ScrollToTop
│   ├── recipes/         RecipeCard, RecipeGrid, RecipeFilters, IngredientList, StepList ...
│   └── ui/              Container, Section, Button, Badge, Rating, EmptyState
└── pages/             One component per route
```

## Adding a recipe

Add an object to `recipeSeed` in `src/data/recipes.ts`. It appears on the Recipes page, its category, search results and
related-recipe suggestions automatically. To add a category, extend `CategoryId` in `src/models/types.ts` and add an
entry in `src/data/categories.ts`.

## Using it in VS Code

1. Open the `recipe-catalog` folder in VS Code.
2. Accept the recommended extensions (Tailwind CSS IntelliSense, Prettier).
3. Run `npm install`, then `npm run dev` in the integrated terminal.

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial commit: recipe catalog"
git branch -M main
git remote add origin https://github.com/<your-username>/recipe-catalog.git
git push -u origin main
```

`node_modules/` and `dist/` are already listed in `.gitignore`.

### Optional: GitHub Pages

Set `base: '/recipe-catalog/'` in `vite.config.ts` (use your repository name). The router picks it up automatically. Because
this is a single-page app, copy `dist/index.html` to `dist/404.html` after building so deep links work on Pages.
