# Architecture Overview — kaas-personal-finance-app

> **Project:** 💰 KAAS — Private, Offline-First Personal Finance Tracker  
> **Classification:** Offline-First Personal Finance & Receipt OCR Application  
> **Last Verified:** 2026-12-21

## 1. System Structure
- **Repository Footprints:** `285` tracked files across top-level directories:
- `.agent/`
- `.agents/`
- `.github/`
- `android/`
- `apk/`
- `assets/`
- `design_refs/`
- `docs/`
- `public/`
- `src/`
- **Detected Stack & Libraries:** @capacitor/android, @capacitor/app, @capacitor/assets, @capacitor/camera, @capacitor/cli, @capacitor/core, @capacitor/filesystem, @capacitor/local-notifications, @capacitor/share, @fontsource/ibm-plex-mono, @testing-library/jest-dom, @testing-library/react
- **Automation & CI:** `.github/workflows/ci.yml`

## 2. Logical Data & Control Flow

```mermaid
flowchart LR
    User["User / Reviewer Client"] --> Surface["Presentation / Entry Layer (kaas-personal-finance-app)"]
    Surface --> Core["Core Processing / Static Assets / Domain Rules"]
    Core --> Storage["Persistence / Output Layer"]
```

## 3. Architectural Boundaries & Design Principles
- **Separation of Concerns:** UI views, domain logic, configuration templates, and security documentation live in distinct directories with zero mixed secret material.
- **Configuration Hygiene:** Runtime credentials (where applicable) are excluded via `.gitignore` and injected solely through server/build environment variables—never bundled into tracked source files.
- **Verification Discipline:** Repository changes follow branch-based PR review and automated status checks before landing on `main`.
