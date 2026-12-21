# Privacy & Data Map — kaas-personal-finance-app

> **Applicable Standard:** Privacy-by-Design & India DPDP Act 2023 (where personal data is processed)  
> **Last Verified:** 2026-12-21

## 1. Data Inventory
| Data Category | Description in `kaas-personal-finance-app` | Storage / Retention |
|---|---|---|
| **Collected Data** | User-entered expenses, categories, budgets, and local receipt images/OCR text stored strictly on-device. | Scoped strictly to functional purpose; minimized by default. |
| **Third-Party Processors** | None (on-device Tesseract.js / Google ML Kit OCR; zero remote finance database). | Documented & limited to explicit runtime needs. |
| **Repository Logs / Secrets** | No production customer PII, passwords, or private keys committed to Git. | Zero PII retention in version control. |

## 2. Data Protection Controls
- **Data Minimization:** Only fields required for the repository's documented functionality are referenced.
- **No Sensitive Leakage:** Demo/test fixtures avoid real user emails, credentials, or production dumps.
- **Access & Deletion:** Where persistent accounts exist (`pooja-admin-portal`, `pooja-coconut-scan-ai`), self-service deletion (`/account-deletion`), privacy notices, and role-scoped authorization (`owner` / `admin`) govern data lifecycle.
