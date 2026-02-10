---
sidebar_label: Usage
sidebar_position: 4
---

# Usage

This repo runs as a Desktop UI app.

## Run the app

### macOS / Linux

- `./gradlew :composeApp:run`

### Windows

- `./gradlew.bat :composeApp:run`

Source:
- `README.md`

## Workflow in the UI

The UI provides three steps:
- Step 1 - Export
- Step 2 - Analyze
- Step 3 - Excel

The enable/disable logic is implemented in:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/App.kt`

### Step 1 - Export (Firestore to CSV)

Inputs:
- Credentials service account JSON path
- participantId
- docRoot (optional override)
- date range (optional)
- limit and orderByField (optional)

Where these inputs come from:
- Credentials: `DesktopCredentialsRepository`
- App config: `DesktopAppConfigRepository` and `AppConfig`
- Exporter: `DesktopFirestoreExporter`

Output:
- One or more `*_export*.csv` files saved in the participant output folder.
- See output naming rules in `docs/outputs/files-and-folders.md`.

### Step 2 - Analyze (KST + coverage)

Input:
- The CSV files created by Export.

Rules for which files are processed:
- See `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/analyze/DesktopCsvAnalyzer.kt`.

Outputs:
- `*_korea_time.csv`
- `collection_analysis.csv` (coverage report)

### Step 3 - Excel (XLSX)

Input:
- The `*_korea_time.csv` files created by Analyze.

Output:
- `KoreaTime_ResearcherView.xlsx` (or with suffix like ` (2)`)

See:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/excel/DesktopResearcherExcelGenerator.kt`

## Packaging

Compose Desktop supports distribution packages.
The repo enables:
- DMG (macOS)
- MSI (Windows)
- DEB (Linux)

See:
- `composeApp/build.gradle.kts` (`nativeDistributions.targetFormats`)

Exact Gradle commands:
- TBD. Run `./gradlew :composeApp:tasks --all` and pick tasks under "Compose desktop tasks".
