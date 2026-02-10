---
sidebar_label: Files and folders
sidebar_position: 1
---

# Output files and folders

## Base folder

Local app folder:
- `~/.datacollection_researcher`

Output folder:
- `~/.datacollection_researcher/output`

These paths are built in:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/credentials/AppDirProvider.kt`
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/App.kt`

## Participant folder

Each run writes files into a participant folder:
- `output/<participantId>/`

If `participantId` is blank, the folder name becomes:
- `output/unknown/`

See:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/io/ParticipantOutputPaths.kt` (`participantDir()`)

## File naming and uniqueness

When the app writes a file, it does not overwrite by default.

If a file already exists, it creates a new file like:
- `name.csv`
- `name (2).csv`
- `name (3).csv`

See:
- `ParticipantOutputPaths.uniqueFile()`

## Export output (Step 1)

Exporter writes CSV files with prefix:
- `<collectionPath>_export`

Details:
- Collection path characters `/` and `\\` are replaced with `__`.
- Exact output filename is created by `ParticipantOutputPaths.buildCsvFile()`.

See:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/export/DesktopFirestoreExporter.kt`

Example patterns:
- `studies__...__participants__...__accel_export.csv`
- `studies__...__participants__...__gps_export (2).csv`

Exact prefix content depends on the Firestore collection path.

## Analyze output (Step 2)

Analyzer creates two files per input export CSV:

1) Converted timestamp file:
- `<inputFileNameWithoutExtension>_korea_time.csv`

2) Coverage report:
- `collection_analysis.csv`

See:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/analyze/DesktopCsvAnalyzer.kt`

## Excel output (Step 3)

Excel generator creates:
- `KoreaTime_ResearcherView.xlsx`

See:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/excel/DesktopResearcherExcelGenerator.kt`
