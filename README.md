# Figma to Code (shadcn/ui)

> ⚠️ **ARCHIVED PROJECT** - This project is no longer actively maintained. See [Phase 0 Evaluation](#why-archived) below for reasoning.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A Figma plugin that converts selected frames to production-ready React + Tailwind + shadcn/ui code.

## Why Archived

After completing a full Phase 0 evaluation, this project was archived due to:

1. **Red Ocean Market** - Builder.io (4M+ installs), Anima (800K+), Locofy (500K+) dominate this space with VC funding
2. **No 10x Advantage** - Token-aware output and shadcn detection are nice-to-have, not switching triggers
3. **Distribution Problem** - Cannot out-market funded competitors as a solo founder

See full analysis in:

- [`phase-0-figma-export-evaluation.md`](phase-0-figma-export-evaluation.md) - Why this fails as a business
- [`phase-0-drift-detection-evaluation.md`](phase-0-drift-detection-evaluation.md) - Alternative idea with better market fit
- [`phase-0-complete-framework.md`](phase-0-complete-framework.md) - The evaluation framework used

## What Was Built

The codebase is **complete and functional** (9,131 lines):

| Component          | Status      | Location                                 |
| ------------------ | ----------- | ---------------------------------------- |
| Traverser          | ✅ Complete | `src/main/codegen/traverser.ts`          |
| Layout Inference   | ✅ Complete | `src/main/codegen/layout-inference.ts`   |
| Tailwind Mapper    | ✅ Complete | `src/main/codegen/tailwind-mapper.ts`    |
| Component Detector | ✅ Complete | `src/main/codegen/component-detector.ts` |
| JSX Emitter        | ✅ Complete | `src/main/codegen/jsx-emitter.ts`        |
| Pipeline           | ✅ Complete | `src/main/codegen/pipeline.ts`           |
| UI Components      | ✅ Complete | `src/ui/components/`                     |

### Features Implemented

- **Smart Component Detection:** Button, Card, Input, Badge, Avatar
- **Auto-Layout Intelligence:** Figma Auto Layout → Tailwind Flexbox
- **Token-Aware Output:** `bg-primary`, `text-muted-foreground` instead of hex values
- **Strict Class Ordering:** Layout → flex → spacing → sizing → typography → bg → borders → effects

## Running Locally

If you want to use or fork this code:

```bash
# Clone
git clone https://github.com/CarylsFree/code-figma-export.git
cd code-figma-export

# Install
npm install

# Build
npm run build

# Load in Figma Desktop
# Menu > Plugins > Development > Import plugin from manifest...
# Select: dist/manifest.json
```

## License

MIT - Feel free to fork, modify, or use as reference for your own projects.

## Lessons Learned

1. **Validate before building** - 9K lines of code written before realizing market was owned
2. **Distribution > Features** - Better product doesn't win against 4M install head start
3. **Phase 0 saves time** - The evaluation framework would have killed this idea in week 1, not week 8

---

_This repository is archived for reference. No issues, PRs, or support will be provided._
