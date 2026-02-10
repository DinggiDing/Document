---
sidebar_label: Common issues
sidebar_position: 1
---

# Troubleshooting - common issues

This page lists common problems and how to fix them.

## Export fails - Credentials file not found

Symptom:
- Error like: "Credentials 파일을 찾을 수 없어요"

Causes:
- The selected JSON file was moved or deleted.

Fix:
- In the app, go to Credentials - Select
- Pick the service account JSON again

Source:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/export/DesktopFirestoreExporter.kt`

## Export fails - Firestore connection failed

Symptom:
- Error like: "Firestore 연결에 실패했어요"

Causes:
- Wrong service account key
- Missing permissions in Firebase / Google Cloud

Fix:
- Check the service account permissions for Firestore
- Use a different key

Where to verify:
- Firestore connection is created in `DesktopFirestoreExporter.createFirestore(...)` (same file)

## Export fails - docRoot is blank or invalid

Symptom:
- Error like: "docRoot가 비어 있어요" or "docRoot 경로가 올바르지 않아요"

Fix:
- Enter `participantId`
- Or set `docRoot` override in config

Where to verify:
- `AppConfig.resolvedDocRoot()`
- `DesktopFirestoreExporter.normalizeFirestoreDocumentPath(...)`
  - TBD: read the exact rules in the rest of `DesktopFirestoreExporter.kt`

## Analyze does nothing - no export CSV found

Symptom:
- Message like: "분석할 CSV가 없어요"

Cause:
- Step 1 Export was not run
- Export results are saved in a different output folder

Fix:
- Run Export first
- Open Output Folder and check for `*_export*.csv`

Source:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/analyze/DesktopCsvAnalyzer.kt`

## Excel fails - no *_korea_time.csv found

Symptom:
- Error like: "*_korea_time.csv 파일이 없어요. Analyze를 먼저 실행해 주세요"

Fix:
- Run Analyze
- Confirm the output folder contains files that end with `_korea_time.csv`

Source:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/excel/DesktopResearcherExcelGenerator.kt`

## Excel output has missing rows

Symptom:
- Raw sheets have fewer rows than the CSV

Cause:
- Excel export has a hard limit: 50,000 rows per raw sheet

Fix:
- Split input CSV files
- Or remove the limit in the generator (developer change)

Source:
- `DesktopResearcherExcelGenerator.kt` (`maxRows = 50_000`)
