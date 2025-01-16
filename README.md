# Remix Starter

This is a starter project to quickly set up a modern web application using **React**, **TypeScript**, and **Vite**. It
includes pre-configured tools and configurations to streamline your development workflow.

---

## Features

- **React 19.x**: A powerful library for building user interfaces.
- **TypeScript 5.x**: Strongly typed JavaScript for catching errors early during development.
- **Vite 5.x**: A fast build tool for development and production-ready applications.
- **ESLint**: Enforced coding standards to keep your code clean and consistent.
- **Prettier** with Tailwind Plugin: Code formatter integrated with TailwindCSS for proper styling.
- **TailwindCSS 3.x**: Fully configured utility-first CSS framework.
- **Husky**: Pre-commit hooks to run checks before committing code.
- **Commitlint**: Ensures conventional commit messages.
- **Remix Flat Routes**: Simplified setup for hierarchical React Router routes with flat file structure.
- **Vite TypeScript Path Aliases**: Simplifies import paths as per `tsconfig.json`.

---

## Commands

### Installation

To install the required dependencies, run:

```bash
npm install
```

### Development Server

Start the development server:

```bash
npm run dev
```

The app will be available at [http://localhost:5173](http://localhost:5173).

### Build for Production

Generate a production-ready build:

```bash
npm run build
```

The build will be available in the `dist` folder.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

---

## Project Structure

```plaintext
├── app
│   ├── components    # Globally Reusable React components
│   ├── routes         # Page components (used with React Router)
│   ├── styles        # Styles (e.g., TailwindCSS customizations)
│   ├── utils         # Utility/helper functions
│   └── root.tsx     # App entry point
│   └── routes.tsx     # App routes definations
├── public            # Static assets
├── tsconfig.json     # TypeScript configuration
├── tailwind.config.js# TailwindCSS configuration
├── vite.config.ts    # Vite configuration
├── .eslintrc.cjs     # ESLint configuration
├── .prettierrc.cjs   # Prettier configuration
└── package.json      # Dependencies and scripts
```

---

## Linting & Formatting

### ESLint

Run ESLint to check for coding errors:

```bash
npm run lint
```

### Prettier

Run Prettier to format your codebase:

```bash
npm run format
```

---

## Adding Git Hooks with Husky

This project uses **Husky** to set up Git hooks. To enable linting on commit:

```bash
npm install husky --save-dev
npx husky install
```

---

## Commit Message Guidelines

Follow **Conventional Commits** when adding changes: