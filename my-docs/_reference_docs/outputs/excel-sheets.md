---
sidebar_label: Excel sheets
sidebar_position: 2
---

# Excel sheets

The Excel file is created in Step 3.

File name (default):
- `KoreaTime_ResearcherView.xlsx`

## Sheet list

Based on the generator code, the workbook includes:
- `Summary`
  - Has basic info and a table of CSV files
  - Columns: `collectionKey`, `fileName`, `records`, `columns`
- One "raw" sheet per input CSV
  - Sheet name format: `<collectionKey> (raw)`
  - Every CSV column becomes an Excel column

Source:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/excel/DesktopResearcherExcelGenerator.kt`

## Limits

- Max rows per raw sheet: 50,000
  - Verify in `DesktopResearcherExcelGenerator` (`maxRows = 50_000`)
- Auto-size columns
  - Summary: columns 0..3
  - Raw: up to 25 columns

## How `collectionKey` is built

The generator tries to extract a short key from the CSV file name.

Rule:
- Take the part before `_export_`
- Split by `__`
- Pick the last token

Source:
- `extractCollectionKey()` in `DesktopResearcherExcelGenerator.kt`

If your export file name does not contain `_export_`, the full base name is used.

## Data types

All raw cell values are written as plain strings.
- No numeric or date formatting is applied.

TBD
- Any additional formatting rules.
- Any additional sheets.
