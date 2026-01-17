# CHANGELOG - FigmaExport Release Notes

All notable changes to FigmaExport will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [1.0.0] - 2026-01-17

### Added

**Core Codegen Pipeline:**

- Implemented complete Figma-to-React code generation pipeline
- Traverser: Converts Figma nodes to IR (Intermediate Representation) tree
- Layout inference: Maps Figma auto-layout to flexbox/grid properties
- Tailwind mapper: Converts styles to Tailwind classes with shadcn token awareness
- Component detector: Heuristic-based detection for Button, Card, Input, Badge, Avatar
- JSX emitter: Generates clean React/shadcn JSX with proper imports

**shadcn/ui Features:**

- Token-aware output: Maps hex colors to shadcn tokens (bg-primary, text-muted-foreground)
- Component detection: Recognizes common patterns and emits shadcn components
- Strict class ordering: layout → flex → spacing → sizing → typography → bg → borders → effects
- Standard Tailwind classes: Uses semantic classes, arbitrary values only when necessary

**UI Components:**

- Export button with loading state and hover interactions
- Code preview panel with syntax highlighting
- Copy-to-clipboard functionality
- Real-time export feedback

**Message Types:**

- Added export-request message type
- Export-complete payload with warnings array

### Changed

- Updated business model from subscription to community-first strategy
- Product name positioning from generic to "shadcn/ui export tool"
- Documentation updated with Phase 1/2/3 rollout strategy

### Fixed

- Fixed exactOptionalPropertyTypes TypeScript strictness issues
- Properly typed ComponentMatch variant as string | undefined
- Fixed TypeScript strict mode violations in pipeline and component detector

---

## [Unreleased]

No unreleased changes.

---

## [0.0.1] - 2026-01-17

### Added

**Project Scaffolding:**

- Initial project structure with TypeScript, React, Vite, esbuild
- Figma plugin manifest configuration
- Development scripts for main thread and UI thread
- Basic UI with Header and SelectionPanel components

**Shared Types:**

- IRNode, LayoutInfo, StyleMap interfaces
- ComponentMatch interface for detected components
- PluginMessage type system for cross-thread communication
- SelectionInfo and ExportResult interfaces

**Initial Codegen:**

- Placeholder traverser, layout-inference, tailwind-mapper structure
- Component detector skeleton
- JSX emitter skeleton
- Pipeline orchestration skeleton

### Changed

- Created AGENTS.md with AI agent guidelines
- Created comprehensive documentation set (PRODUCT, TECHNICAL, ROADMAP, etc.)
- Established code style conventions

---

## [0.0.2] - [PLANNED]

### Planned

- Component detection: Button, Card, Badge, Input, Avatar
- Token-aware Tailwind mapping
- Component library mapping UI
- Logic preservation (diffing)
- Design token sync (Figma variables)
