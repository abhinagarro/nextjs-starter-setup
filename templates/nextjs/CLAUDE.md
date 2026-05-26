# Enterprise Frontend Engineering Rules

## Architecture

- Follow Atomic Design principles
- Shared-first architecture
- Config-driven implementation
- Strict TypeScript
- No `any`
- SCSS modules only
- Typed services
- Reusable hooks

---

## Folder Rules

Use:

- components/
- services/
- hooks/
- utils/
- constants/
- store/
- shared/

Do NOT create:
- feature-based architecture
- deeply nested structures

---

## Component Rules

Every component must contain:

- Component.tsx
- Component.types.ts
- Component.module.scss
- README.md
- index.ts

---

## Naming Convention

Components:
- PascalCase

Hooks:
- useXxx

Utils:
- camelCase

Constants:
- UPPER_SNAKE_CASE

---

## API Rules

- API logic only inside services/
- No fetch calls inside components
- Use typed request/response interfaces

---

## AI Rules

### Think Before Coding

- Avoid assumptions
- Ask clarification if unclear
- Prefer maintainable code

### Simplicity First

- Avoid overengineering
- Avoid premature abstractions

### Surgical Changes

- Touch only required files
- Avoid unrelated refactors

---

## Validation Checklist

Before finalizing:

- npm run lint
- npm run type-check
- npm run build

---

## Forbidden

- No inline styles
- No untyped props
- No direct API calls inside components
- No duplicated logic