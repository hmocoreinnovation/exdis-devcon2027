# EXDIS — Automated Revit Model Assessment (DevCon 2026)

Public, sanitized repository for the **EXDIS** DevCon 2026 session (*Turning BIM Standards into Automated Revit Model Assessments*).

> **Note:** All internal credentials, API keys, and real candidate evaluation files have been excluded.

## Repository Structure

- dynamo/ — Dynamo graphs (HMO_DYN_MASTER EXAM.dyn, HMO_DYN_ANALISIS EXAM.dyn, HMO_DYN_CALIFICACION EXAM.dyn) for automated .rvt model auditing.
- dashboard/ — Local interactive web dashboard (index.html, pp.js, styles.css) with a sample scorecard (HMO_CALIFICACION EXAM_EJEMPLO.xlsx).
- 	emplates/ — Master Excel evaluation template (HMO_MASTER_EXAM_TEMPLATE.xlsx).
- scripts/ — Google Apps Script helper for generating per-candidate theoretical exam sheets.

## Quick Start (Dashboard)

1. Open dashboard/INICIAR_LOCALHOST.bat (or dashboard/Abrir_Dashboard.bat).
2. Load dashboard/HMO_CALIFICACION EXAM_EJEMPLO.xlsx to preview candidate competency analytics.
