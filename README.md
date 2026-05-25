# Next.js Starter — Complete Setup Guide

This document explains:

- What we built
- Why we built it
- Architecture decisions
- npm package setup
- CLI generator setup
- Publishing process
- Best practices

---

# Goal

Create a starter system where teams can run:

```bash
npx create-base-starter-app og-app
```

and instantly get:

- Next.js
- TypeScript
- SCSS Modules
- Atomic Design
- Shared architecture
- Typed setup
- Service layer
- Husky
- Lefthook
- Folder structure
- Reusable components
- Documentation

---

# Final Architecture

We created TWO applications.

---

# 1. CLI APPLICATION

This is the npm package.

```txt
base-starter/
```

Purpose:

- Published to npm
- Generates projects
- Copies template
- Initializes setup

---

# 2. GENERATED NEXTJS APPLICATION

This lives inside:

```txt
templates/nextjs
```

Purpose:

- Real project starter
- Copied into user project
- Frontend architecture

---

# Final Folder Structure

```txt
base-starter/
├── dist/
├── src/
├── templates/
│   └── nextjs/
├── package.json
├── tsconfig.json
├── README.md
```

---

# CLI Architecture

## src/index.ts

Main CLI entrypoint.

```ts
#!/usr/bin/env node
```

Purpose:

- Ask project name
- Copy template
- Initialize project

---

# Why dist Exists

We use:

```bash
tsup
```

to compile TypeScript.

Flow:

```txt
src/index.ts
   ↓
tsup build
   ↓
dist/index.js
```

npm runs:

```txt
dist/index.js
```

NOT TypeScript directly.

---

# Why src Should NOT Be Published

`src/` is development source code only.

Users only need:

```txt
dist/
```

So we added:

```json
"files": [
  "dist",
  "README.md"
]
```

This prevents unnecessary files from being published.

---

# Next.js Template Setup

Inside:

```txt
templates/nextjs
```

we created architecture.

---

# Enterprise Folder Structure

```txt
templates/nextjs/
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

# Atomic Design

We used:

```txt
components/
├── atoms
├── molecules
├── organisms
├── templates
```

Benefits:

- Reusability
- Scalability
- Better UI consistency

---

# Shared Architecture

We removed feature-based nesting and used shared architecture instead.

Example:

```txt
services/
hooks/
utils/
types/
```

Benefits:

- Easier onboarding
- Better discoverability
- Enterprise scalability

---

# SCSS Setup

Each component contains:

```txt
Button/
├── Button.tsx
├── Button.types.ts
├── Button.module.scss
├── README.md
├── index.ts
```

Benefits:

- Typed props
- Scoped styles
- Self-documenting components

---

# TypeScript Setup

Enabled:

```json
"strict": true
```

Avoided:

```txt
any
```

Used:

- interfaces
- reusable types
- typed services

---

# Service Layer Pattern

API logic isolated inside:

```txt
services/
```

Example:

```ts
export const getUsers = async () => {
  return apiClient.get('/users');
};
```

Benefits:

- Reusable APIs
- Better testing
- Clean UI components

---

# Husky Setup

Purpose:

- Git hooks

Installed:

```bash
npm install husky --save-dev
```

Initialized:

```bash
npx husky init
```

Example hook:

```bash
npm run lint
```

---

# Lefthook Setup

Purpose:

- Faster git hooks

Installed:

```bash
npm install lefthook --save-dev
```

Configured:

```yml
pre-commit:
  parallel: true

  commands:
    lint:
      run: npm run lint
```

---

# npm Package Setup

## package.json

Important fields:

```json
{
  "bin": {
    "create-base-starter-app": "./dist/index.js"
  }
}
```

This creates executable CLI.

---

# Build Setup

Used:

```bash
tsup
```

Build command:

```json
"build": "tsup src/index.ts --format esm,cjs --dts && cp -R templates dist/templates"
```

Purpose:

- Build CLI
- Copy templates into dist

---

# Why Templates Must Be Copied

Initially we got error:

```txt
ENOENT templates/nextjs
```

because published package did not include templates.

Fix:

```bash
cp -R templates dist/templates
```

Now templates publish correctly.

---

# npm Publish Issues We Solved

---

## 1. Husky Not Found

Problem:

```txt
husky: command not found
```

Cause:

- prepare script ran before install

Fix:

```json
"prepare": "husky || true"
```

---

## 2. SCSS @use Error

Problem:

```txt
@use rules must be written before any other rules
```

Fix:

Move all:

```scss
@use
```

to TOP of file.

---

## 3. TypeScript DTS Errors

Problem:

```txt
baseUrl deprecated
moduleResolution deprecated
```

Fix:

Updated tsconfig:

```json
"moduleResolution": "Bundler",
"ignoreDeprecations": "6.0"
```

---

## 4. npm 2FA Publish Error

Problem:

```txt
403 Forbidden
```

Cause:

npm required token publishing.

Fix:

Created:

- Granular Access Token
- Bypass 2FA enabled

Configured:

```bash
npm config set //registry.npmjs.org/:_authToken TOKEN
```

---

## 5. Same Version Publish Error

Problem:

```txt
You cannot publish over previously published versions
```

Fix:

```bash
npm version patch
```

---

# How Publishing Works

---

# Step 1

Build package:

```bash
npm run build
```

---

# Step 2

Verify package:

```bash
npm pack
```

---

# Step 3

Publish:

```bash
npm publish --access public
```

---

# Final Usage

Users can now run:

```bash
npx create-base-starter-app my-app
```

and instantly get enterprise setup.

---

# Enterprise Benefits

## Faster onboarding

New developers start immediately.

---

## Consistent architecture

All teams follow same structure.

---

## Reusable components

Shared design system.

---

## Better scalability

Large applications stay maintainable.

---

## Strong typing

Reduced runtime bugs.

---

# Recommended Future Improvements

- TurboRepo
- Storybook
- Playwright
- Docker
- GitHub Actions
- Kubernetes configs
- Component generators
- CLI flags
- Monorepo support
- Environment generators

---

# Recommended Commands

## Local Development

```bash
npm run dev
```

---

## Build Package

```bash
npm run build
```

---

## Publish

```bash
npm publish --access public
```

---

## Test Package Locally

```bash
npm link
```

then:

```bash
npx create-base-starter-app my-app
```

---

# Final Notes

This setup is designed for:

- Enterprise frontend teams
- Large scale applications
- Shared engineering standards
- Long-term maintainability
- Rapid project initialization

---

# Maintained By

Starter Frontend Architecture Team