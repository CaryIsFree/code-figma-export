# AGENTS.md - AI Agent Guidelines for FigmaExport

> Guidelines for AI coding agents working on this Figma plugin codebase.

**Generated:** 2026-01-17T14:05:00Z  
**Commit:** 6243982  
**Branch:** main

---

## Project Status

**Stage:** Pre-development (documentation complete, implementation NOT started)

**What exists:**
- Documentation in `docs/` (PRODUCT.md, TECHNICAL.md, ROADMAP.md, etc.)
- SPEC.md (source of truth)
- This AGENTS.md

**What does NOT exist yet:**
- `package.json`, `tsconfig.json`, `manifest.json`
- `src/` directory structure
- Any TypeScript/React code
- Test files or fixtures

**Implication:** Build commands (`npm run dev`, etc.) documented below are PLANNED, not functional. First task is scaffolding the project.

---

## Project Overview

**FigmaExport** is a Figma plugin that converts selected design frames into production-ready React + Tailwind + shadcn/ui code. The plugin operates in Figma's dual-environment model (main sandbox thread + UI iframe).

**Project Stage:** Pre-development (documentation complete, implementation not started)

---

## Build & Run Commands

```bash
# Development - watch mode with hot reload
npm run dev

# Production build - bundles main.js + ui.html to dist/
npm run build

# Run all unit tests
npm run test

# Run a single test file
npm run test -- path/to/test.test.ts

# Run tests matching a pattern
npm run test -- --grep "component detection"

# Run E2E tests (Playwright)
npm run test:e2e

# Run single E2E test file
npm run test:e2e -- tests/e2e/export-flow.spec.ts

# Lint
npm run lint

# Format
npm run format
```

---

## Code Style Guidelines

### TypeScript

- **Strict mode enabled** - No `as any`, `@ts-ignore`, or `@ts-expect-error`
- Use explicit return types for public functions
- Prefer `interface` over `type` for object shapes
- Use `unknown` over `any` for truly dynamic values
- Exhaustive switch statements with `never` for default

```typescript
// Good
export function extractLayout(node: SceneNode): LayoutInfo {
  // ...
}

// Bad - implicit return type
export function extractLayout(node: SceneNode) {
  // ...
}
```

### Imports

- Organize imports in groups: external deps, internal absolute, relative
- Use path aliases: `@/` for src root, `@shared/` for shared types
- Named exports preferred over default exports

```typescript
// External dependencies
import React from 'react';
import { clsx } from 'clsx';

// Internal absolute paths
import { IRNode } from '@shared/types';
import { mapToTailwind } from '@/main/codegen/tailwind-mapper';

// Relative paths (same module)
import { extractStyles } from './style-utils';
```

### Naming Conventions

| Entity | Convention | Example |
|--------|------------|---------|
| Files (general) | kebab-case | `tailwind-mapper.ts` |
| Files (React components) | PascalCase | `ExportButton.tsx` |
| Interfaces | PascalCase, no `I` prefix | `LayoutInfo`, `ComponentMatch` |
| Types | PascalCase | `StyleMap`, `NodeType` |
| Functions | camelCase, verb prefix | `extractLayout`, `mapToTailwind` |
| Constants | SCREAMING_SNAKE | `DETECTORS`, `DEFAULT_GAP` |
| React components | PascalCase | `Preview`, `ComponentMapper` |
| Hooks | camelCase, `use` prefix | `usePlugin`, `useExport` |

### Error Handling

- Never use empty catch blocks
- Throw descriptive Error objects with context
- Use Result pattern for recoverable errors in code generation pipeline

```typescript
// Good
if (selection.length === 0) {
  throw new Error('No selection: Please select a frame to export');
}

// Bad
try {
  // ...
} catch (e) {} // Silent failure
```

### Tailwind Class Ordering

Follow this order when generating or writing Tailwind classes:

1. **Layout** - display, position, overflow, z-index
2. **Flexbox/Grid** - flex, items, justify, gap
3. **Spacing** - padding, margin
4. **Sizing** - width, height, min-*, max-*
5. **Typography** - text, font, leading, tracking
6. **Backgrounds** - bg-*
7. **Borders** - border, rounded
8. **Effects** - shadow, opacity
9. **Transitions** - transition, duration, ease
10. **Interactivity** - cursor, pointer-events

```tsx
// Good
<div className="flex flex-col gap-4 p-6 w-full text-sm bg-white rounded-lg shadow-md" />

// Bad - random order
<div className="shadow-md flex p-6 bg-white gap-4 text-sm w-full rounded-lg flex-col" />
```

---

## Architecture Overview

### Dual-Environment Model

```
MAIN THREAD (Sandbox)          UI THREAD (iframe)
├── src/main/                  ├── src/ui/
│   ├── index.ts               │   ├── index.tsx
│   ├── selection.ts           │   ├── App.tsx
│   └── codegen/               │   ├── components/
│       ├── pipeline.ts        │   └── hooks/
│       ├── traverser.ts       │
│       ├── layout-inference.ts│
│       ├── component-detector.ts
│       ├── tailwind-mapper.ts │
│       └── jsx-emitter.ts     │
│                              │
└── Figma API access           └── React UI, no Figma API
    postMessage communication
```

**Main Thread:** Figma API access, node traversal, code generation. No DOM/browser APIs.  
**UI Thread:** React UI, user interactions, preview display. No Figma API access.  
**Shared:** Types and message definitions in `src/shared/`.

### Code Generation Pipeline

```
Selection → Traversal → Analysis → Transformation → Emission
    │           │           │             │            │
    ▼           ▼           ▼             ▼            ▼
 Figma      Build IR    Detect        Convert      Generate
 Node        Tree      Components    to React       JSX
```

---

## Testing Guidelines

### Test Structure

```
tests/
├── codegen/           # Unit tests for code generation
│   ├── traverser.test.ts
│   ├── layout-inference.test.ts
│   └── component-detector.test.ts
├── fixtures/          # Figma design fixtures for snapshot tests
│   ├── buttons/
│   ├── cards/
│   └── layouts/
└── e2e/               # Playwright end-to-end tests
```

### Test Conventions

- Test files: `*.test.ts` or `*.spec.ts`
- Use `describe` blocks to group related tests
- Test names should describe behavior: "should detect Button when frame has text, background, and border radius"
- Fixture tests compare against `.expected.tsx` files

```typescript
describe('component-detector', () => {
  describe('Button detection', () => {
    it('should detect Button when frame has text, background, and border radius', () => {
      // ...
    });
  });
});
```

---

## Common Patterns

### IR Node Structure

All Figma nodes are converted to this intermediate representation:

```typescript
interface IRNode {
  id: string;
  type: 'element' | 'component' | 'text';
  figmaType: string;
  name: string;
  styles: StyleMap;
  layout: LayoutInfo;
  children: IRNode[];
  componentMatch?: ComponentMatch;
}
```

### Component Detection

Components are detected by heuristics with confidence scores (0-1). Match if confidence >= 0.75.

```typescript
interface ComponentMatch {
  component: 'Button' | 'Card' | 'Input' | 'Badge' | 'Avatar';
  confidence: number;
  props: Record<string, unknown>;
  variant?: string;
}
```

### Cross-Thread Communication

Use typed message passing between main and UI threads:

```typescript
// src/shared/messages.ts
type PluginMessage =
  | { type: 'selection-changed'; payload: SelectionInfo }
  | { type: 'export-complete'; payload: ExportResult }
  | { type: 'error'; payload: { message: string } };

// Main thread
figma.ui.postMessage({ type: 'export-complete', payload: result });

// UI thread
window.onmessage = (event: MessageEvent<PluginMessage>) => {
  if (event.data.type === 'export-complete') {
    // Handle result
  }
};
```

---

## Quality Targets

| Metric | MVP Target |
|--------|------------|
| Auto-layout frame accuracy | 90% zero-edit |
| Component detection precision | 80% |
| Export speed (50 nodes) | < 2 seconds |
| Code compiles without error | 98% |

---

## What NOT to Support (v1.0)

These are explicitly out of scope for MVP - do not implement:

- Absolute positioning (non-auto-layout frames)
- Gradients, masks, blur effects
- Image/icon export
- Component variants (export default state only)
- Responsive breakpoints
- DRY extraction / component deduplication
- Logic preservation / code merging

When encountering unsupported features:
1. Show warning in plugin UI
2. Export with fallback (div + comment)
3. Log to analytics for prioritization

---

## Tech Stack Reference

| Layer | Technology |
|-------|------------|
| Main thread | TypeScript, esbuild |
| UI thread | React 18, Tailwind CSS, Vite |
| Testing | Vitest, Playwright |
| Linting | ESLint, Prettier |
| Types | TypeScript strict mode |

---

## Agent-Specific Notes

1. **No source code exists yet** - This is a greenfield project. Create files following the structure in `docs/TECHNICAL.md`.

2. **shadcn/ui is the core differentiator** - All component detection should map to shadcn/ui components, not generic HTML.

3. **Main thread has no DOM** - The Figma sandbox cannot use browser APIs like `fetch`, `localStorage`, or any DOM manipulation.

4. **Test with fixtures** - Create `.fig.json` fixtures and `.expected.tsx` outputs for snapshot testing.

5. **Tailwind class order matters** - Generated code quality is the product's core value. Follow the class ordering strictly.

---

## MCP Servers (Model Context Protocol)

This project uses MCP servers for enhanced AI agent capabilities. Configuration is in `opencode.jsonc`.

### Currently Enabled

| Server | Type | URL | Purpose |
|--------|------|-----|---------|
| **Figma** | Remote | `https://mcp.figma.com/mcp` | Direct Figma API access for design data extraction |

### Usage Notes

- The Figma MCP server provides direct access to Figma documents, components, and styles
- Use for fetching live design data during development and testing
- Requires Figma authentication (handled by the MCP server)
- **WARNING:** The Figma MCP server is currently non-functional. Do not rely on it.

---

## Git Workflow

### Repository

- **Remote:** `https://github.com/CarylsFree/code-figma-export.git`
- **Default Branch:** `main`

### Branch Naming Convention

| Branch Type | Pattern | Example |
|-------------|---------|---------|
| Feature | `feature/<short-description>` | `feature/button-detection` |
| Bugfix | `fix/<issue-or-description>` | `fix/tailwind-class-order` |
| Refactor | `refactor/<scope>` | `refactor/codegen-pipeline` |
| Docs | `docs/<topic>` | `docs/api-reference` |
| Chore | `chore/<task>` | `chore/update-deps` |

### Commit Message Format

Follow [Conventional Commits](https://www.conventionalcommits.org/) with subject + body structure:

```
<type>(<scope>): <subject>

<body>

[optional footer]
```

#### Subject Line (REQUIRED)

- **Format:** `<type>(<scope>): <imperative description>`
- **Max length:** 72 characters
- **Capitalization:** lowercase after colon
- **No period** at the end
- **Imperative mood:** "add" not "added" or "adds"

#### Body (RECOMMENDED for non-trivial changes)

- Separated from subject by **one blank line**
- Wrap at **80 characters**
- Explain **what** and **why**, not how (code shows how)
- Use bullet points for multiple items

#### Types

| Type | When to Use |
|------|-------------|
| `feat` | New feature or capability |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, whitespace, no code change |
| `refactor` | Code restructuring, no behavior change |
| `test` | Adding or updating tests |
| `perf` | Performance improvement |
| `chore` | Build process, dependencies, tooling |
| `ci` | CI/CD configuration |
| `revert` | Reverting a previous commit |

#### Scopes (project-specific)

| Scope | Applies To |
|-------|------------|
| `codegen` | Code generation pipeline |
| `traverser` | Node traversal |
| `detector` | Component detection |
| `tailwind` | Tailwind class mapping |
| `jsx` | JSX emission |
| `ui` | Plugin UI (React) |
| `main` | Main thread (sandbox) |
| `shared` | Shared types/messages |
| `test` | Test infrastructure |
| `deps` | Dependencies |

#### Examples

**Simple (subject only):**
```
feat(detector): add Button component detection
```

**With body:**
```
fix(tailwind): correct class ordering for flex properties

The flex-direction class was being placed after justify-content,
causing specificity issues in some edge cases.

- Moved flex-direction to position 2 in ordering
- Added regression test for nested flex containers
```

**Breaking change:**
```
feat(codegen)!: change IR node structure

BREAKING CHANGE: IRNode.styles is now a Map instead of object.
Migrate by replacing `node.styles.color` with `node.styles.get('color')`.
```

**Multi-line body with bullets:**
```
refactor(pipeline): extract style extraction to separate module

Improves testability and reduces coupling between traverser and mapper.

- Created src/main/codegen/style-extractor.ts
- Moved extractStyles, extractLayout, extractTypography
- Added unit tests for each extraction function
- No behavior changes
```

### Git Commands Reference

```bash
# Check current status
git status

# Create feature branch
git checkout -b feature/your-feature-name

# Stage all changes
git add .

# Commit with conventional message
git commit -m "feat(scope): description"

# Push new branch
git push -u origin feature/your-feature-name

# Create PR via GitHub CLI
gh pr create --title "feat(scope): description" --body "## Summary\n- What changed"

# Sync with main
git fetch origin
git rebase origin/main
```

### Pull Request Guidelines

1. **Title:** Follow commit message format (`feat(scope): description`)
2. **Body:** Include summary, testing notes, screenshots if UI changes
3. **Size:** Keep PRs focused and reviewable (<400 lines preferred)
4. **Tests:** Include tests for new functionality
5. **Lint:** Ensure `npm run lint` passes before requesting review

---

## Project Documentation

### Documentation Structure

```
docs/
├── PRODUCT.md           # Product vision, features, user stories
├── TECHNICAL.md         # Architecture, data flow, implementation details
├── ROADMAP.md           # Timeline, milestones, priorities
├── VALIDATION.md        # Success metrics, testing criteria
├── PROJECT_STATUS.md    # Current status, blockers, next steps
└── FOUNDER_CONSTRAINTS.md # Resource constraints template
```

### Documentation Update Protocol

Update documentation when:
- Completing a major feature or milestone
- Changing architecture or data flow
- Adding new components or patterns
- Resolving blockers or pivoting approach

### Key Files to Reference

| File | When to Read |
|------|--------------|
| `docs/TECHNICAL.md` | Before implementing any feature |
| `docs/PRODUCT.md` | To understand user requirements |
| `docs/ROADMAP.md` | To check current priorities |
| `AGENTS.md` | For code style and conventions |

---

## Docker (Future)

> **Note:** Docker is not currently configured for this project. This section documents planned Docker support.

### Planned Configuration

When Docker support is added, expect:

```bash
# Build development container
docker build -t figma-export:dev .

# Run development environment
docker-compose up dev

# Run tests in container
docker-compose run --rm test
```

### Container Strategy

| Container | Purpose |
|-----------|---------|
| `dev` | Development environment with hot reload |
| `test` | Isolated test runner |
| `build` | Production build generation |

---

## Environment Setup

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm 9+
- Git

### First-Time Setup

```bash
# Clone repository
git clone https://github.com/CarylsFree/code-figma-export.git
cd code-figma-export

# Install dependencies
npm install

# Start development
npm run dev
```

### IDE Configuration

**VS Code recommended extensions:**
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- TypeScript Importer

**Settings (`.vscode/settings.json`):**
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.preferences.importModuleSpecifier": "non-relative"
}
```
