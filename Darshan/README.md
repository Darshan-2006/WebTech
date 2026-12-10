# DARSHANOS — Adaptive Personal Intelligence OS

DARSHANOS is a **local-first, quiet-luxury Personal Operating System** combining a spatial desktop environment, strategic Goal & Milestone planning, an administrative LifeOS Vault, a bidirectional Personal Intelligence Graph, and an explainable Machine Learning behavioral engine (Random Forest + TreeSHAP).

---

## Core Architecture & Capabilities

1. **Spatial Desktop Environment (`DesktopV2` / `Orbit` / `WindowManager`)**
   - Multi-window spatial shell with drag, minimize, maximize, focus stacking, atmospheric modes, and live desktop intelligence widgets.
   - First-run 3-step Onboarding Tour and keyboard-accessible confirmation dialogs for destructive actions.

2. **Strategic Goals, Milestones & Behavioral Tasks (`GoalsApp`)**
   - Hierarchical `Goal → Milestone → Task` execution model with priority tiers, target deadlines, duration estimates, complexity ratings, and task dependencies (`dependsOn`).
   - Full task lifecycle states (`todo`, `in_progress`, `completed`, `postponed`, `abandoned`) generating structured behavioral telemetry events.

3. **Personal Intelligence Graph (`GraphQueryEngine` / `GraphIntelligenceService`)**
   - Real-time bidirectional graph topology (`graph_entities` and `graph_relationships` in IndexedDB).
   - Evaluates dependency chains, blocked tasks, cascading failure impacts, and graph-aware **Next Move** recommendations.

4. **LifeOS Administrative Vault (`LifeOSApp`)**
   - Manages 7 real-world administrative entity types: **Documents**, **Obligations**, **Deadlines**, **Subscriptions**, **Warranties**, **Applications**, and **Appointments**.
   - Air-gapped document privacy: stores only local structural metadata (`fileName`, `fileSize`, `fileType`, `lastModified`)—never uploading sensitive document files to external servers.

5. **Unified Personal Intelligence Center (`IntelligenceCenter` / `RADAR`)**
   - **Drift Radar**: Real-time task slippage probability predicted by the local FastAPI ML backend with exact **TreeSHAP** feature explanations.
   - **Momentum Index**: Transparent velocity and consistency scoring across active goals.
   - **Next Move**: Reproducible multi-factor task ranking combining urgency, drift risk, and downstream graph unblocking impact.
   - **Connected Future Impact**: Interactive simulation answering *"What happens if I delay this task?"*
   - **Life Alerts**: Priority-ranked expiry and deadline warnings across LifeOS and Goals.

6. **Genuine Personalized Machine Learning (`PersonalizedLearningService`)**
   - Cold-start safety: uses the pre-trained **Bootstrap Random Forest** model until sufficient personal ground-truth history is observed.
   - Ground-truth outcome labeling (`labelingEngine.ts`): labels resolved tasks ($0$ = On Track, $1$ = Drift Occurred) without future data leakage.
   - Promotion Gate: only promotes a personalized model (`ml/models/personalized/personalized_rf.joblib`) when $N \ge 20$ labeled examples exist, both classes are represented, and 5-fold Stratified Cross-Validation achieves $\text{Accuracy} \ge 0.70$ and $F_1 \ge 0.70$.

7. **System Preferences, Backup & Data Sovereignty (`SettingsApp`)**
   - Full JSON database backup export (`darshanos-backup-[timestamp].json`) and validated restore across all 8 IndexedDB Schema v4 stores.
   - Live ML model diagnostics, manual retraining trigger, and one-click rollback to bootstrap.
   - Danger Zone local factory reset protected by explicit `"RESET"` confirmation.

---

## Documentation Index

- [**ARCHITECTURE.md**](./ARCHITECTURE.md) — System architecture, layered diagrams, provider hierarchy, and IndexedDB Schema v4.
- [**PRODUCT.md**](./PRODUCT.md) — Complete product specification, feature inventory, and user journeys.
- [**PRIVACY.md**](./PRIVACY.md) — Local-first data sovereignty, air-gapped document metadata, and zero-telemetry guarantees.
- [**ML_SYSTEM.md**](./ML_SYSTEM.md) — 8-feature vector specification, ground-truth labeling rules, promotion gate, and TreeSHAP explainability.
- [**TESTING.md**](./TESTING.md) — Automated verification suites (`verify-graph` through `verify-phase22`), backend tests, and manual checklists.
- [**FINAL_VALIDATION.md**](./FINAL_VALIDATION.md) — End-to-end validation logs, build verification, and production readiness report.

---

## Quick Start

### 1. Start the Local ML Backend (Port 8000)
```bash
cd backend
..\ml\venv\Scripts\python.exe -m uvicorn app.main:app --port 8000 --reload
```

### 2. Start the DARSHANOS Frontend (Port 5173)
```bash
npm install
npm run dev
```

### 3. Run Verification & Production Build
```bash
npx tsc --noEmit
npm run build
npx tsx scripts/verify-phase22.ts
```
