# Phase 0 Evaluation: FigmaExport (Figma-to-Code Plugin)

**Date:** 2026-01-19
**Idea:** Figma plugin that exports selected frames to production-ready React + Tailwind + shadcn/ui code
**Status:** 🔴 NO GO (as paid product) / 🟢 GO (as free step 1)

---

## Executive Summary

| Aspect               | Finding                                         | Confidence |
| -------------------- | ----------------------------------------------- | ---------- |
| **Problem**          | Real but commoditized                           | High       |
| **Market**           | Large but dominated by incumbents               | High       |
| **Competition**      | Builder.io (4M+), Anima (800K+), Locofy (500K+) | High       |
| **Technical**        | Already built (9,131 LOC)                       | Complete   |
| **Business Model**   | Unviable as paid product                        | High       |
| **As Step 1 (Free)** | Strong for audience building                    | High       |

**Score as Paid Product: 7/18 = 🔴 NO GO**
**Score as Free Step 1: N/A (different evaluation criteria)**

---

## The Idea

**Problem:** Designers create in Figma, developers rebuild in code. Manual translation is slow, error-prone, and tedious.

**Solution:** Plugin that converts Figma frames to clean React + Tailwind + shadcn/ui code with:

- Token-aware output (`bg-primary` not `#0f172a`)
- Component detection (Button, Card, Input, Badge, Avatar)
- Strict Tailwind class ordering
- Auto-layout to flexbox mapping

**What's Built:**

- Complete codegen pipeline (9,131 lines)
- Working UI with preview and copy
- Build succeeds, ready for Figma Community

---

## Research Findings

### 1. Competitive Landscape (CRITICAL)

**Dominant Players:**

| Tool                     | Installs   | Funding      | Team Size     |
| ------------------------ | ---------- | ------------ | ------------- |
| **Builder.io**           | 4,000,000+ | $50M+ raised | 50+ engineers |
| **Anima**                | 800,000+   | $30M+ raised | 30+           |
| **Locofy**               | 500,000+   | $25M raised  | 25+           |
| **Figma to Code (HTML)** | 200,000+   | Unknown      | Unknown       |
| **TeleportHQ**           | 100,000+   | $2.5M raised | 15+           |

**Your Position:**

- 0 installs (not launched)
- $0 funding
- 1 person, 10 hrs/week

**Verdict: RED OCEAN** - Market is owned by well-funded incumbents with massive distribution.

---

### 2. Pain Evidence (Q1)

**The problem IS real:**

- Designers and developers spend hours on handoff
- Manual code translation introduces errors
- Design intent gets lost in implementation

**BUT the problem is already "solved" for most users:**

- Builder.io handles 4M+ users
- Anima handles 800K+ users
- Good enough solutions exist at scale

**Key Insight:** Pain exists, but awareness of existing solutions is high. Users searching for "figma to code" find Builder.io first.

**Verdict: YELLOW FLAG** - Real problem, but solved by incumbents.

---

### 3. Market Size (Q2)

| Segment                        | Size             | Notes                              |
| ------------------------------ | ---------------- | ---------------------------------- |
| **TAM** (Design-to-Code Tools) | $500M+           | Part of larger design tools market |
| **SAM** (Figma Plugin Users)   | 10M+ Figma users | Subset who need code export        |
| **SOM** (Realistic capture)    | Very small       | Incumbents own distribution        |

**Revenue Math (if paid):**

- Price: $19/mo
- Needed for $100K ARR: 438 paying users
- Conversion at 3%: Need 14,600 free users
- Getting 14,600 users against Builder.io: **Extremely difficult**

**Verdict: RED FLAG** - Market size is large but inaccessible.

---

### 4. Whitespace Analysis (Q3)

| Metric                       | Value               | Threshold | Status          |
| ---------------------------- | ------------------- | --------- | --------------- |
| Largest competitor           | 4,000,000+ installs | <50K      | ❌ FAR EXCEEDED |
| # of well-funded competitors | 5+                  | <3        | ❌              |
| Gap in market                | None obvious        | Clear gap | ❌              |

**Your "Differentiators":**

| Claimed Advantage       | Reality                                   |
| ----------------------- | ----------------------------------------- |
| Token-aware output      | Nice, but not 10x                         |
| shadcn/ui detection     | Niche, most users don't use shadcn        |
| Tailwind class ordering | Quality-of-life, not switching trigger    |
| Open source             | Good for community, doesn't drive revenue |

**Verdict: RED FLAG** - No whitespace. Market is saturated.

---

### 5. 10x Advantage Analysis (Q4)

**10x Test:**

| Dimension           | You              | Builder.io                | 10x?                |
| ------------------- | ---------------- | ------------------------- | ------------------- |
| Code quality        | Good             | Good                      | No                  |
| Speed               | Fast             | Fast                      | No                  |
| Component detection | 5 components     | Many more                 | No                  |
| Framework support   | React only       | React, Vue, Angular, etc. | No                  |
| Price               | $19/mo (if paid) | Free tier exists          | No                  |
| Distribution        | 0 users          | 4M users                  | **They're 10x you** |

**Reality Check:** Builder.io has 10x advantage over YOU, not the other way around.

**Verdict: RED FLAG** - No 10x advantage. You're at a 10x DISadvantage.

---

### 6. Bootstrap Path (Q5)

| Factor       | Assessment                                        |
| ------------ | ------------------------------------------------- |
| Sales cycle  | N/A (product-led)                                 |
| Deal size    | $19-49/mo                                         |
| Distribution | Figma Community (but competitors dominate search) |
| CAC          | High (competing for same keywords)                |

**The Distribution Problem:**

- User searches "figma to code" → finds Builder.io (4M installs, top ranking)
- Your plugin: buried on page 3
- Paid ads: outspent by VC-funded competitors
- Content marketing: outproduced by funded content teams

**Verdict: RED FLAG** - Distribution is owned by incumbents.

---

## Phase 0 Scorecard (As Paid Product)

### Phase 0.1: Market Reality Check

| #   | Question        | Score | Evidence                                        |
| --- | --------------- | ----- | ----------------------------------------------- |
| 1   | Problem real?   | 🟡    | Real but commoditized, solved by existing tools |
| 2   | Market size?    | 🟡    | Large but inaccessible                          |
| 3   | Whitespace?     | ❌    | Builder.io 4M+, Anima 800K+, no gap             |
| 4   | 10x advantage?  | ❌    | No. Competitors have 10x advantage over you     |
| 5   | Bootstrap-able? | ❌    | Distribution owned by funded competitors        |

**Phase 0.1 Score: 1/5** ❌

### Phase 0.2: Business Model Viability

| #   | Question        | Score | Evidence                                          |
| --- | --------------- | ----- | ------------------------------------------------- |
| 6   | 3% conversion?  | ❌    | Can't get users to convert if you can't get users |
| 7   | Unit economics? | 🟡    | Fine if you had users                             |
| 8   | Churn?          | 🟡    | Unknown, probably moderate                        |
| 9   | GTM clear?      | ❌    | Figma Community is dominated by competitors       |
| 10  | Defensible?     | ❌    | No moat against funded players                    |

**Phase 0.2 Score: 1/5** ❌

### Phase 0.3: Founder-Problem Fit

| #   | Question                | Score | Evidence                                            |
| --- | ----------------------- | ----- | --------------------------------------------------- |
| 11  | Motivated 18-24 months? | ❌    | Already identified as "step 1", not primary passion |
| 12  | Unfair advantages?      | 🟡    | Technical ability, but no distribution edge         |
| 13  | Runway?                 | 🟡    | 10 hrs/week is tight                                |

**Phase 0.3 Score: 1/3** ❌

### Phase 0.4: Execution Readiness

| #   | Question         | Score | Evidence                                       |
| --- | ---------------- | ----- | ---------------------------------------------- |
| 14  | POC ready?       | ✅    | Already built!                                 |
| 15  | LTV:CAC ≥ 3:1?   | ❌    | CAC too high competing with funded players     |
| 16  | TTV <5 min?      | ✅    | Select frame → export → done                   |
| 17  | High agency?     | 🟡    | Pivoting pattern, but technically capable      |
| 18  | Switching costs? | ❌    | Zero. Users can switch to Builder.io instantly |

**Phase 0.4 Score: 2/5** 🟡

---

## Final Score (As Paid Product)

| Phase                    | Score    |
| ------------------------ | -------- |
| 0.1: Market Reality      | 1/5      |
| 0.2: Business Model      | 1/5      |
| 0.3: Founder Fit         | 1/3      |
| 0.4: Execution Readiness | 2/5      |
| **TOTAL**                | **5/18** |

**Decision: 🔴 NO GO (as paid product)**

---

## Why This Fails as a Business

```
┌─────────────────────────────────────────────────────────┐
│  THE FIGMA-TO-CODE COMPETITIVE REALITY                  │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Builder.io                                             │
│  ████████████████████████████████████████  4,000,000    │
│                                                         │
│  Anima                                                  │
│  ██████████████████████  800,000                        │
│                                                         │
│  Locofy                                                 │
│  ████████████████  500,000                              │
│                                                         │
│  Others                                                 │
│  ████████  200,000                                      │
│                                                         │
│  You                                                    │
│  .  0                                                   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**You cannot out-market, out-feature, or out-distribute VC-funded competitors.**

---

## BUT: FigmaExport as Step 1 (Free)

Different framing, different evaluation:

### Step 1 Goals (Stairstep Approach)

| Goal                       | Does FigmaExport Achieve It?           |
| -------------------------- | -------------------------------------- |
| **Ship something**         | ✅ Already built                       |
| **Break pivoting pattern** | ✅ Forces you to publish               |
| **Learn Figma Community**  | ✅ First plugin, learn distribution    |
| **Build audience**         | ✅ Free = more installs = email list   |
| **Validate step 2**        | ✅ Users = feedback on drift detection |

### Step 1 Evaluation

| Factor         | Assessment                                     |
| -------------- | ---------------------------------------------- |
| Effort to ship | **Zero** - already built                       |
| Risk           | **Zero** - it's free                           |
| Upside         | Email list, credibility, distribution learning |
| Downside       | None (you're not monetizing)                   |

**Decision: 🟢 GO (as free step 1)**

---

## The Strategy

```
STEP 1: FigmaExport (FREE)
├─ Ship to Figma Community this week
├─ Goal: 1,000+ installs in 3 months
├─ Collect emails: "Want updates? New features?"
├─ Ask users: "What's your biggest design-code pain?"
├─ Learn: Figma Community, distribution, user feedback
│
↓ (after 1,000+ installs)
│
STEP 2: Drift Detection (PAID)
├─ Built on step 1 audience
├─ Validated pain from step 1 feedback
├─ Email list for launch
├─ Credibility from step 1
└─ This is where revenue happens
```

---

## Comparison: Two Paths

| Path              | FigmaExport Paid        | FigmaExport Free → Drift Detection |
| ----------------- | ----------------------- | ---------------------------------- |
| Revenue potential | Low (red ocean)         | High (blue ocean)                  |
| Competition       | Builder.io 4M+          | Whitespace exists                  |
| Time to revenue   | Never (can't get users) | 6-12 months (step 2)               |
| Learning          | Minimal                 | Maximum                            |
| Risk              | Wasted effort           | No risk (free)                     |

---

## Action Plan

### This Week

| Day       | Task                                                      |
| --------- | --------------------------------------------------------- |
| **Day 1** | Final polish: README, screenshots for Figma Community     |
| **Day 2** | Create Figma Community listing (icon, cover, description) |
| **Day 3** | Submit to Figma Community                                 |
| **Day 4** | Post on Twitter: "I built a free Figma-to-code plugin"    |
| **Day 5** | Share in Design Buddies Slack, r/FigmaDesign              |

### Success Metrics (Step 1)

| Metric                  | Target | Timeline |
| ----------------------- | ------ | -------- |
| Installs                | 100+   | Week 1   |
| Installs                | 500+   | Month 1  |
| Installs                | 1,000+ | Month 3  |
| Email signups           | 50+    | Month 1  |
| User feedback responses | 10+    | Month 1  |

### Graduation Criteria (Move to Step 2)

Move to drift detection when:

- [ ] 1,000+ FigmaExport installs (proves distribution)
- [ ] 50+ email list (audience for step 2)
- [ ] 5+ user conversations about drift pain (validation)
- [ ] Shipped something (broke pivoting pattern)

---

## Key Takeaways

1. **As a paid business: NO GO.** Red ocean, dominated by funded competitors, no path to meaningful revenue.

2. **As free step 1: GO.** Zero risk, forces shipping, builds audience for step 2.

3. **The code is already written.** Not shipping it is pure waste. Ship it free.

4. **Step 2 is where the business is.** Drift detection has whitespace. FigmaExport builds the foundation.

5. **Stop optimizing, start shipping.** The pivoting pattern ends when you publish something.

---

## Appendix: Competitor Feature Comparison

| Feature             | FigmaExport | Builder.io | Anima     | Locofy    |
| ------------------- | ----------- | ---------- | --------- | --------- |
| React               | ✅          | ✅         | ✅        | ✅        |
| Vue                 | ❌          | ✅         | ✅        | ✅        |
| Angular             | ❌          | ✅         | ✅        | ✅        |
| Tailwind            | ✅          | ✅         | ✅        | ✅        |
| shadcn/ui           | ✅          | ❌         | ❌        | ❌        |
| Token-aware         | ✅          | Partial    | ❌        | ❌        |
| Component detection | 5 types     | Many       | Many      | Many      |
| Responsive          | ❌          | ✅         | ✅        | ✅        |
| **Installs**        | **0**       | **4M+**    | **800K+** | **500K+** |
| **Price**           | Free        | Free tier  | Free tier | Free tier |

**Note:** Your shadcn/ui and token-aware features are nice differentiators, but not enough to overcome the distribution gap. They ARE enough to attract a niche audience who cares about code quality—which becomes your step 2 validation pool.
