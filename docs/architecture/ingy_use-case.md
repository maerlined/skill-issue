from pathlib import Path

content = """# INGY × ClickUp: Minimal Model + CEO Onboarding Flow (Mock Use-Case)

This is a compact, practical model of what INGY (a <20-person nerdy startup) likely wants to **display in ClickUp**, and which **workflows** matter most—based on the CEO’s requests to the cloud engineer (Lucas).
Goal: design an **automated, hyperpersonalised learning / onboarding session** (“learning by doing”) that guides a CEO through ClickUp without needing to know how to prompt an AI.

---

## The simple model: what INGY wants to see on screen

### 1) Organizations (Accounts)
What the CEO implicitly wants per company:

- **Account maturity** (explicitly mentioned)
- **Major account** (explicitly wants it as a *column*, not a separate tab)
- **Upcoming deals** (revenue potential)
- **Open account actions** (important items not tied to a deal)
- Optionally: **Open issues / support** (fits their ops/support channels)

If ClickUp had to show only **5 columns** on an “Accounts” view:

**Org | Major? | Maturity | Next deal | Open items count**

---

### 2) Deals (Pipeline + Forecast)
The CEO’s forecast ask boils down to these fields:

- **Deal stage** (e.g., Quoted / Negotiation / Won / Lost)
- **Finance status** (Quoted / Invoiced / Paid — his “certainty” lens)
- **Value**
- **Probability**
- **Expected close month**
- **Weighted value** (already implemented as `value * probability / 100`)

If you only keep **6 deal fields**, keep:

**Org | Stage | Finance status | Close month | Value | Probability (→ weighted)**

---

### 3) Open items (Actions)
He wants “open actions across accounts and deals with filters” → one concept:

- **Open items** (tasks) with:
  - belongs to **Org** (and optionally a Deal)
  - **Owner**
  - **Due date**
  - **Type** (Sales / Ops / Support)
  - **Status** (Open / Waiting / Done)

That’s the minimum that still feels “real” and useful.

---

## ClickUp workflows that matter for this company

These map directly to the CEO’s asks (and implied pain points).

### Workflow A: Weekly Forecast Ritual
CEO wants: revenue graph for coming months + certainty layers.

Minimum requirements for Deals:
- **Close month**
- **Stage**
- **Finance status**
- **Value**
- **Probability**
- **Weighted value** (formula)

Dashboard tiles that matter:
1. **Weighted forecast by month**
2. **Committed vs at-risk** (Won vs Quoted/Negotiation)
3. **Invoiced vs Paid** (finance reality check)

If stacked bars aren’t possible, use:
- separate charts per status OR grouped bars
- plus drill-down table when clicking a bar

---

### Workflow B: Account 360 (per-company view)
CEO wants: a per-company view showing upcoming deals + open actions.

Template / view per Organization:
- “Deals linked to this Org”
- “Open items linked to this Org”
- a lightweight “recent changes” / activity feel

---

### Workflow C: Open Items Radar
CEO wants: an easy overview + filters to see where things go wrong.

A single all-company table view: **All open items**

Filters that matter:
- by **Owner** (workload)
- by **Org** (which customer is burning)
- by **Due date** (what’s late)
- by **Type** (sales vs ops vs support)

---

### Workflow D: Data hygiene / trust (the hidden blocker)
CEO asks: “Are you sure all tasks are there? Under activities only 4…”

Translation: he doesn’t trust the system yet.

Onboarding must teach:
- how to view “everything” (not just filtered subsets)
- how to diagnose “empty” views (filters / relationships / permissions)

---

## Onboarding assistant: “learning by doing” session (CEO-mode)

**Target length:** ~12–15 minutes
**Outcome:** CEO can self-serve revenue certainty + spot risk + trust the data.

### Step 1 — The money view (Dashboard)
- “This is your Revenue Forecast.”
- **Task:** Change date range from “This month” → “Next 3 months”.

**Lesson:** dashboards are the CEO home screen.

---

### Step 2 — Certainty (pipeline vibes vs actual cash)
- “Quoted isn’t money. Paid is money. Let’s separate hope from reality.”
- **Task:** Filter chart/table to **Finance status = Paid**.

**Lesson:** filters = control, finance status = certainty.

---

### Step 3 — Drill down (trust through transparency)
- “Click a bar → see which deals make it up.”
- **Task:** Click the **March** bar → open the drill-down table.

**Lesson:** every chart is traceable to underlying items.

---

### Step 4 — Major accounts (column, not a parallel universe)
- “Major accounts is a column, not a separate tab.”
- **Task:** Filter deals to **Major accounts = Yes**.

**Lesson:** custom fields + filters beat “special tabs”.

---

### Step 5 — One company, full picture (Account 360)
- “Pick a company. Here are deals + open items in one place.”
- **Task:** Open an Organization → view linked Deals + linked Open Items.

**Lesson:** account pages = a reliable narrative.

---

### Step 6 — Add one deal (tiny real action)
- **Task:** Create a Deal:
  - Value: **€80k**
  - Probability: **50%**
  - Close month: **May**
  - Stage: **Quoted**
- Then: “Watch May’s weighted forecast change.”

**Lesson:** edits move the forecast → ownership dopamine.

---

### Step 7 — Fix a “missing tasks” moment (confidence booster)
- “If something looks empty, it’s usually a filter, a relationship, or permissions.”
- **Task:** Clear filters / switch to “All tasks” / verify relationship field is set.

**Lesson:** troubleshooting is simple → trust returns.

---

## Minimal mock dataset (small but believable)

You only need:
- **5 Organizations**
- **10 Deals**
- **15 Open Items**

Make the deals intentionally mixed so dashboards feel alive:
- 3 **Quoted**
- 3 **Negotiation**
- 2 **Won/Invoiced**
- 2 **Paid**
- Close months spread across **3–4 months**
- 2 “Major accounts” that dominate revenue

Include **one intentionally buggy scenario** to teach troubleshooting:
- a **Major account** Organization with **0 linked deals** (to teach why views can look empty).

---

## The punchline model (build everything around this)
For INGY’s CEO, ClickUp is basically:

**Accounts → Deals → Forecast**
and
**Accounts → Open Items → Risk**

Everything else is garnish.
"""

out_path = Path("/mnt/data/ingy_clickup_onboarding_model.md")
out_path.write_text(content, encoding="utf-8")
out_path.as_posix()
