# Threat Model — kaas-personal-finance-app

> **Scope:** `kaas-personal-finance-app` (Offline-First Personal Finance & Receipt OCR Application)  
> **Last Verified:** 2026-12-21

## 1. Assets & Trust Boundaries
| Asset | Trust Boundary | Sensitivity |
|---|---|---|
| Source code, UI assets & documentation | Git repository (`main`) vs contributor branches | Medium |
| Runtime configuration & API tokens | Host environment (`.env`) vs tracked files | Critical (never committed) |
| User inputs / uploaded payloads (where active) | Untrusted client input vs validation layer | High |

## 2. Threat Analysis & Verified Mitigations
1. **Secret & Credential Exposure (STRIDE: Information Disclosure)**
   - *Control:* Strict `.gitignore` coverage, removed raw secrets from history/docs, and environment-variable injection (`N/A — no tracked server secrets`).
2. **Unauthorized Code Modification / Tampering**
   - *Control:* Changes land via pull requests onto `main`; automated CI/lint checks validate builds and syntax where configured (1 workflow(s)).
3. **Supply-Chain & Dependency Risk**
   - *Control:* Lockfiles & audited package ranges maintained cleanly without automated unvetted breaking upgrades.
4. **Input Validation & Client/Server Trust**
   - *Control:* Server-side or build-time validation enforced for active API/runtime paths; static showcase repositories avoid privileged backend endpoints altogether.

## 3. Residual Risks & Ongoing Practices
- Periodically audit third-party dependencies via `npm audit` / `pip-audit` / OSV-Scanner whenever dependencies are updated.
- Follow the coordinated disclosure process documented in `SECURITY.md` (`verified present`).
