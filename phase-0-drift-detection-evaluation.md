# Phase 0 Evaluation: Design-Code Drift Detection

**Date:** 2026-01-19
**Idea:** Automated tool that compares Figma designs to live implementations and highlights visual/spec differences
**Status:** PENDING (awaiting founder answers on Q11, Q13, Q17)

---

## Executive Summary

| Aspect             | Finding                                     | Confidence |
| ------------------ | ------------------------------------------- | ---------- |
| **Problem**        | Real and quantified ($58K/mo lost per team) | High       |
| **Market**         | $1.2-2.4B SOM, growing                      | High       |
| **Competition**    | Enterprise dominated, prosumer gap exists   | High       |
| **Technical**      | POC achievable in 2 weeks                   | High       |
| **Business Model** | Viable but churn risk needs mitigation      | Medium     |
| **Overall**        | Promising - pending founder fit validation  | -          |

**Preliminary Score: 12.5/18** (pending 3 founder questions)
**If founder answers YES to Q11, Q13, Q17: 15.5/18 = GO WITH CAUTION**

---

## Research Findings

### 1. Pain Evidence (Q1)

**The problem is REAL and QUANTIFIED:**

| Metric                     | Impact                           | Source              |
| -------------------------- | -------------------------------- | ------------------- |
| Monthly team loss          | **$58,500** per 10-person team   | UXPin 2025          |
| Feedback never implemented | **43%** of design intent lost    | CoLab Software 2025 |
| Launch delays              | **90%** of teams affected        | CoLab Software 2025 |
| Developer time wasted      | **25%** (1 week/month) on rework | Industry analysis   |

**Social Evidence:**

- "Pale imitation syndrome" - developers work for weeks only for output to be labeled wrong
- "Dumpster fire" - described as "broken telephone where final message bears passing resemblance to original"
- New job role emerging: "Design QA Engineer" specifically to catch drift

**Verdict: STRONG GREEN FLAG**

---

### 2. Market Size (Q2)

| Market Layer                       | Size          | Growth           |
| ---------------------------------- | ------------- | ---------------- |
| **TAM** (Digital Design Tools)     | $15.6B (2024) | → $76.9B by 2034 |
| **SAM** (UX Design Market)         | $11.4B (2025) | -                |
| **SOM** (Visual Testing/Design QA) | $1.2B (2024)  | → $2.5B by 2031  |

**Target Customer Profile:**

- **Company size:** 6-15 designers (pain threshold)
- **Budget:** $1,500-2,200/designer/year on tooling
- **Buyer:** Design Operations Lead, Design System Manager
- **Trigger:** 25:1 designer-to-ops ratio = budget unlocked

**Revenue Math:**

- Target: $500K ARR
- Price: $30/seat/month = $360/year
- Needed: ~1,400 paying seats
- At 3% conversion from 47K free users = achievable

**Verdict: GREEN FLAG**

---

### 3. Competitive Landscape (Q3)

**Enterprise Players (Expensive):**
| Tool | Focus | Pricing |
|------|-------|---------|
| Applitools Eyes | Visual AI Testing | Enterprise ($5K-15K/yr) |
| Sauce Visual | Visual Regression | Enterprise (Sauce customers) |
| Chromatic | Storybook Snapshots | $149+/mo base |

**Adjacent Tools (Not Drift Detection):**
| Tool | Users | Focus |
|------|-------|-------|
| Tokens Studio | 184K | Token management |
| zeroheight | 89K | Documentation |
| EightShapes Specs | 89.8K | Spec generation |
| Stark | 40K | Accessibility |

**Key Gap Identified:**

- Enterprise tools: $5K-15K/year - too expensive for mid-market
- No affordable Figma-native drift detection tool exists
- "Prosumer" gap for 6-50 designer teams

**Recent Funding (Signals Market Interest):**

- Tempo: $5M Seed (Oct 2025) - design engineer collaboration
- Falcon: $1.5M Pre-seed (Nov 2025) - real-time sync
- Knapsack: $10M Series A (Oct 2025) - design system record
- Supernova: $9.2M (Sept 2025) - design system automation

**Verdict: GREEN FLAG - Whitespace exists**

---

### 4. Differentiation (Q4)

**Potential 10x Advantage:**

- **PRICE**: 10x cheaper than Applitools ($30/mo vs $400+/mo)

**2x+ Advantages (compounding):**

1. **Figma-native**: Works inside designer's existing workflow
2. **TTV Speed**: <5 min to first value (vs hours for enterprise setup)
3. **CI/CD Simplicity**: GitHub Action, not enterprise deployment
4. **Indie/Bootstrapped Focus**: Built for mid-market, not enterprise

**Verdict: YELLOW FLAG - Need to prove 10x in practice**

---

### 5. Technical Feasibility (Q14)

**Core Technical Stack:**
| Component | Solution | Difficulty |
|-----------|----------|------------|
| Figma specs extraction | Figma REST API (colors, spacing, fonts) | Easy |
| Design token extraction | `/v1/files/{key}/variables/local` endpoint | Easy |
| Screenshot capture | Playwright | Easy |
| Computed style extraction | `window.getComputedStyle()` via Playwright | Easy |
| Visual diffing | pixelmatch library | Easy |
| Node-to-DOM mapping | data-attributes or naming heuristics | **Medium** |

**The Hard Part:** Semantic mapping - knowing which Figma node corresponds to which HTML element.

**Solutions:**

1. `data-figma-id` attributes in code (requires dev cooperation)
2. Name-based heuristics (Figma layer name → CSS class/test-id)
3. AI-assisted matching (future enhancement)
4. Figma Code Connect integration (if team uses it)

**POC Timeline: 2 weeks**
| Task | Duration |
|------|----------|
| Figma API integration | 2 days |
| Playwright screenshot + computed styles | 2 days |
| Node-to-DOM mapper (heuristic) | 3 days |
| Diffing engine (visual + JSON) | 3 days |
| CLI/Report output | 2 days |

**Verdict: GREEN FLAG - Technically achievable**

---

### 6. Business Model Analysis

**Unit Economics (Q7, Q15):**
| Metric | Value |
|--------|-------|
| Price | $30/seat/month |
| COGS | ~$5/seat/month (screenshots, API calls, hosting) |
| Gross Margin | 83% |
| LTV (12mo, 5% churn) | ~$300 |
| CAC (organic Figma Community) | ~$30-50 |
| **LTV:CAC** | **6-10:1** |

**Churn Risk (Q8):**

- Risk: "Fix once, leave" behavior
- Mitigation strategies:
  - CI/CD integration (becomes workflow dependency)
  - Historical drift tracking (data accumulation)
  - Team collaboration features
  - Design system compliance scoring

**GTM Channels (Q9):**
| Tier | Channel | Action |
|------|---------|--------|
| 1 | Slack/Discord | Design Buddies, Figma Friends, Reactiflux |
| 2 | X (Twitter) | Design Twitter, build-in-public |
| 3 | Reddit | r/FigmaDesign, r/webdev, r/reactjs |
| 4 | Product Hunt | Post-MVP launch |
| 5 | Figma Community | Plugin listing (free tier) |

**Defensibility (Q10):**

- Risk: Figma could build this (they have Code Connect)
- Mitigation:
  - Too narrow for Figma to prioritize (visual QA is niche)
  - Move fast, build community moat
  - Natural acquisition target
  - Data accumulation creates switching costs

---

## Phase 0 Scorecard

### Phase 0.1: Market Reality Check

| #   | Question        | Score | Evidence                                              |
| --- | --------------- | ----- | ----------------------------------------------------- |
| 1   | Problem real?   | ✅    | $58K/mo lost, 43% feedback lost, 90% teams delayed    |
| 2   | Market size?    | ✅    | SOM $1.2-2.4B, supports $500K ARR goal                |
| 3   | Whitespace?     | ✅    | No dominant player, enterprise gap for prosumer       |
| 4   | 10x advantage?  | 🟡    | 10x on price, 2x on TTV/simplicity - needs validation |
| 5   | Bootstrap-able? | ✅    | $30/mo PLG, Figma Community distribution              |

**Phase 0.1 Score: 4.5/5**

### Phase 0.2: Business Model Viability

| #   | Question        | Score | Evidence                                           |
| --- | --------------- | ----- | -------------------------------------------------- |
| 6   | 3% conversion?  | 🟡    | Likely based on comparable tools, needs validation |
| 7   | Unit economics? | ✅    | LTV:CAC 6-10:1, 83% margins                        |
| 8   | Churn?          | 🟡    | Risk exists, mitigations identified                |
| 9   | GTM clear?      | ✅    | Channel hierarchy defined, communities identified  |
| 10  | Defensible?     | 🟡    | Moderate - Figma risk, but narrow niche            |

**Phase 0.2 Score: 3.5/5**

### Phase 0.3: Founder-Problem Fit

| #   | Question                   | Score | Notes                                            |
| --- | -------------------------- | ----- | ------------------------------------------------ |
| 11  | Motivation (18-24 months)? | ❓    | **FOUNDER MUST ANSWER**                          |
| 12  | Unfair advantages?         | ✅    | Built figma-to-code, full-stack, knows ecosystem |
| 13  | Runway (12+ months)?       | ❓    | **FOUNDER MUST ANSWER**                          |

**Phase 0.3 Score: 1/3 confirmed + 2 TBD**

### Phase 0.4: Execution Readiness

| #   | Question         | Score | Evidence                                      |
| --- | ---------------- | ----- | --------------------------------------------- |
| 14  | POC in 2 weeks?  | ✅    | Tech stack proven, timeline realistic         |
| 15  | LTV:CAC ≥ 3:1?   | ✅    | 6-10:1 calculated                             |
| 16  | TTV <5 min?      | ✅    | Connect Figma → Enter URL → See diff          |
| 17  | High agency?     | ❓    | **FOUNDER MUST ANSWER**                       |
| 18  | Switching costs? | 🟡    | Moderate - CI/CD integration, historical data |

**Phase 0.4 Score: 3.5/5**

---

## Final Score

| Phase                      | Score       |
| -------------------------- | ----------- |
| 0.1: Market Reality        | 4.5/5       |
| 0.2: Business Model        | 3.5/5       |
| 0.3: Founder Fit           | 1/3 + 2 TBD |
| 0.4: Execution Readiness   | 3.5/5       |
| **TOTAL (confirmed)**      | **12.5/18** |
| **If Q11, Q13, Q17 = YES** | **15.5/18** |

---

## Decision Gate

### If Score is 15.5/18: GO WITH CAUTION

**Proceed to Phase 1 (MVT) with awareness of:**

1. Churn risk - must build CI/CD integration early
2. Conversion uncertainty - validate with interviews
3. Figma platform risk - move fast, build community

### Phase 1 Plan (If GO)

**Week 1 - Phase 1A: POC (Your Environment)**

- Build CLI: Figma frame URL + live URL → drift report
- Extract Figma specs via API
- Screenshot live page via Playwright
- Generate visual diff + spec comparison
- Test on your own figma-to-code output

**Week 2 - Phase 1B: Real Validation**

- Find 2-3 design teams (Slack DMs, Twitter, Discord)
- Run tool on THEIR Figma + staging URLs
- Collect feedback: "Would you pay $20/mo?"
- Identify gaps and friction

**Week 3-4 - Phase 2: Presale (RAT)**

- Create landing page with demo video
- Offer early access at $15/mo (discounted)
- Target: 5+ prepays or strong "yes I'd pay" signals

---

## Questions for Founder

Before finalizing GO/NO-GO decision:

1. **Q11 - Motivation**: On a scale of 1-10, how excited are you about solving design-dev drift? Would you work on this for 2 years even if growth is slow?

2. **Q13 - Runway**: Do you have 12+ months of runway/support? Can you commit 20+ hrs/week?

3. **Q17 - Agency**: Have you shipped 2+ projects solo under pressure? Can you handle customer discovery, technical debugging, and marketing alone?

---

## Key Risks to Monitor

| Risk                         | Likelihood | Impact | Mitigation                                    |
| ---------------------------- | ---------- | ------ | --------------------------------------------- |
| Churn after initial fix      | Medium     | High   | CI/CD integration, historical tracking        |
| Figma builds native solution | Low        | High   | Move fast, community moat, acquisition target |
| Semantic mapping too hard    | Low        | Medium | Start with data-attributes, add AI later      |
| Conversion below 3%          | Medium     | Medium | Iterate on positioning, pricing, TTV          |

---

## Appendix: Competitor Deep Dive

### Direct Competitors

| Tool               | Function          | Drift Detection           | Price                |
| ------------------ | ----------------- | ------------------------- | -------------------- |
| Applitools Eyes    | Visual AI Testing | Figma baseline comparison | Enterprise           |
| Sauce Visual       | Visual Regression | Figma baselines           | Enterprise           |
| Figma Code Connect | Dev Experience    | Links design to code      | Figma Org/Enterprise |
| Builder.io Fusion  | AI Visual IDE     | Component sync            | $473+/mo teams       |

### Adjacent Tools (Not Competitors)

| Tool              | Users | Function         | Why Not Competitor         |
| ----------------- | ----- | ---------------- | -------------------------- |
| Tokens Studio     | 184K  | Token management | Tokens only, not visual    |
| zeroheight        | 89K   | Documentation    | Docs, not comparison       |
| Stark             | 40K   | Accessibility    | A11y, not visual drift     |
| EightShapes Specs | 89.8K | Spec generation  | Specs, not live comparison |

### Gap Analysis

| Segment                     | Current Solution          | Pain Level   | Our Opportunity             |
| --------------------------- | ------------------------- | ------------ | --------------------------- |
| Enterprise (500+ employees) | Applitools, Sauce         | Low (solved) | None                        |
| Mid-market (50-500)         | Manual QA, some Chromatic | High         | **Primary target**          |
| SMB (10-50)                 | Nothing or manual         | Very High    | **Primary target**          |
| Indie/Small teams (<10)     | Nothing                   | Medium       | Secondary (price sensitive) |
