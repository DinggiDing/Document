---
sidebar_label: Configuration
sidebar_position: 3
---

# Configuration

This app stores two kinds of local settings:
- Credentials config (service account JSON path)
- App config (participant, Firestore docRoot, date range, export limits)

## Local app folder

The local app folder is:
- `~/.datacollection_researcher`

Verify in:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/credentials/AppDirProvider.kt`

## Credentials config

The credentials config file is:
- `~/.datacollection_researcher/.credentials.local.json`

It stores a path to a service account JSON file.

File format (exact):
- Verify in `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/credentials/DesktopCredentialsRepository.kt` (`toJson()`)

Example:

```json
{
  "credentialPath": "/absolute/path/to/service_account.json"
}
```

Notes:
- The app does minimal validation. It only checks the file looks like JSON.
- The app saves the *path*. It does not copy the JSON key into the app folder.

## App config

The app config file is:
- `~/.datacollection_researcher/app_config.json`

Verify in:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/config/DesktopAppConfigRepository.kt`

The model is `AppConfig`:
- `composeApp/src/commonMain/kotlin/com/hdil/datacollection_researcher/config/AppConfig.kt`

### Keys

- `participantId` (String)
- `docRoot` (String, nullable)
  - Firestore document path
  - When blank, the app builds it from `participantId`
  - See `AppConfig.resolvedDocRoot()`
- `dateRange`
  - `startMillisUtc` (Long, nullable)
  - `endMillisUtc` (Long, nullable)
- `limit` (Int)
  - Default: 500
- `orderByField` (String)
  - Default: `"__name__"`
- `maxBatch` (Int)
  - Default: 1000
  - TBD: This key is stored, but current export code shown does not use it.
  - Verify usage with search for `maxBatch`.

### Full example `app_config.json`

```json
{
  "participantId": "P001",
  "docRoot": null,
  "dateRange": {
    "startMillisUtc": 1704067200000,
    "endMillisUtc": 1704672000000
  },
  "limit": 500,
  "orderByField": "__name__",
  "maxBatch": 1000
}
```

Notes:
- `endMillisUtc` is an exclusive end time.
  - For custom date inputs, the app saves end as "next day 00:00" in UTC.
  - Verify in `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/config/DateRangeCalculatorJvm.kt`.

## Environment variables

No env vars were found in the inspected Kotlin sources.
- TBD: confirm by searching for `System.getenv`.

## CLI arguments

This repo is a GUI app.
No CLI args were found.
- TBD: confirm by checking `main.kt` and any `args: Array<String>` entry points.
