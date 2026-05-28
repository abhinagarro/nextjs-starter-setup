# Next.js Starter

Next.js starter template built using:

* Next.js App Router
* TypeScript
* SCSS Modules
* Atomic Design
* Config Driven Architecture
* Service Layer Pattern
* Strict Naming Conventions
* Reusable Shared Architecture
* ESLint + Prettier
* Jest + React Testing Library
* Playwright
* Husky + Lefthook
* Typed APIs
* Enterprise Folder Structure
* Developer Experience Optimized

---

# Features

## Architecture

* Atomic Design
* Shared reusable modules
* Strict separation of concerns
* Service-driven architecture
* Scalable folder structure
* Typed everything

---

# Tech Stack

| Technology   | Usage              |
| ------------ | ------------------ |
| Next.js      | Frontend Framework |
| TypeScript   | Type Safety        |
| SCSS Modules | Styling            |
| ESLint       | Linting            |
| Jest         | Unit Testing       |
| Playwright   | E2E Testing        |
| Prettier     | Formatting         |
| Husky        | Git Hooks          |
| Lefthook     | Fast Git Hooks     |
| Axios        | API Calls          |
| Zod          | Validation         |
| Zustand      | State Management   |

---

# Folder Structure

```txt
.
├── app
├── assets
├── components
├── constants
├── hooks
├── schemas
├── services
├── shared
├── store
├── styles
├── tests
├── types
├── utils
```

---

# Architecture Rules

## Components

Reusable UI components.

```txt
components/
├── atoms
├── molecules
├── organisms
├── templates
```

---

## Services

All API integrations.

```txt
services/
├── api-client
├── user-service
```

Rules:

* No API calls inside components
* Use service layer only
* Always typed responses

---

## Shared

Shared reusable application logic.

```txt
shared/
├── layouts
├── providers
├── lib
```

---

## Constants

Application constants.

```txt
constants/
├── api-endpoints.ts
├── app-routes.ts
```

---

## Types

Global reusable types.

```txt
types/
├── api.types.ts
├── common.types.ts
```

---

## Hooks

Reusable hooks only.

```txt
hooks/
├── useDebounce
├── usePagination
```

Rules:

* Hooks must start with `use`
* No business logic
* Keep reusable

---

# Naming Convention

| Type         | Convention                |
| ------------ | ------------------------- |
| Components   | PascalCase                |
| Hooks        | useCamelCase              |
| Services     | kebab-case                |
| Constants    | UPPER_SNAKE_CASE          |
| Types        | PascalCase                |
| SCSS Modules | ComponentName.module.scss |

---

# Example Component Structure

```txt
Button/
├── Button.tsx
├── Button.types.ts
├── Button.module.scss
├── README.md
├── index.ts
```

---

# Component Example

## Button.tsx

```tsx
import styles from './Button.module.scss';

import { ButtonProps } from './Button.types';

export const Button = ({
  children,
}: ButtonProps) => {
  return (
    <button className={styles.button}>
      {children}
    </button>
  );
};
```

---

# Running Project

## Install Dependencies

```bash
npm install
```

## Start Development Server

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

## Start Production Server

```bash
npm run start
```

---

# Scripts

| Script             | Usage            |
| ------------------ | ---------------- |
| npm run dev        | Start dev server |
| npm run build      | Production build |
| npm run start      | Start production |
| npm run lint       | Run ESLint       |
| npm run test       | Run Jest tests   |
| npm run test:e2e   | Run Playwright   |
| npm run format     | Run Prettier     |
| npm run type-check | Run TypeScript   |

---

# Husky Setup

## Install

```bash
npm install husky --save-dev
```

## Initialize

```bash
npx husky init
```

## Example Pre Commit Hook

```bash
npx husky add .husky/pre-commit "npm run lint"
```

---

# Lefthook Setup

## Install

```bash
npm install lefthook --save-dev
```

## lefthook.yml

```yml
pre-commit:
  parallel: true

  commands:
    lint:
      run: npm run lint

    typecheck:
      run: npm run type-check
```

---

# API Layer Example

## services/user-service/user-service.ts

```ts
import { apiClient } from '@/services/api-client';

export const getUsers = async () => {
  const response = await apiClient.get('/users');

  return response.data;
};
```

---

# SCSS Rules

* Always use SCSS Modules
* No global styles except base styles
* Avoid nesting more than 3 levels
* Use variables and mixins

---

# TypeScript Rules

* Strict mode enabled
* Avoid `any`
* Use interfaces for objects
* Use types for unions

---

# Git Workflow

## Branch Naming

```txt
feature/user-management
bugfix/header-alignment
hotfix/api-timeout
```

## Commit Convention

```txt
feat: add login page
fix: resolve navbar issue
refactor: optimize api layer
```

---

# VSCode Extensions

Recommended:

* ESLint
* Prettier
* SCSS IntelliSense
* Path IntelliSense
* Error Lens

---

# Recommended VSCode Settings

```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

---

# Enterprise Guidelines

## Do

* Keep components reusable
* Keep business logic isolated
* Use typed APIs
* Use service layer
* Keep folders clean

## Avoid

* Direct API calls in UI
* Large components
* Inline styles
* Global mutable state
* Duplicated logic

---

# Future Enhancements

* Turborepo Support
* Storybook
* Playwright
* CI/CD Templates
* Docker Support
* Kubernetes Deployment
* Microfrontend Support

---

# License

MIT

---

# Maintained By

Enterprise Frontend Architecture Team
