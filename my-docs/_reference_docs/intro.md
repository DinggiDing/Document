---
sidebar_position: 1
---

# DataCollection Researcher - Quickstart

This repo is a Kotlin Multiplatform (KMP) Desktop app (JVM).

It helps a researcher run a 3-step workflow:
- Export - Firestore to CSV
- Analyze - convert timestamps to Korea time (KST) and create a coverage report
- Excel - generate a researcher-friendly XLSX

## Main workflow commands

This repo does not have `package.json`.

The main workflow is based on Gradle tasks.

- Run the desktop app (dev)
  - macOS/Linux:
    - `./gradlew :composeApp:run`
  - Windows:
    - `./gradlew.bat :composeApp:run`

Packaging tasks exist via Compose Desktop.
- See `composeApp/build.gradle.kts` (`compose.desktop.nativeDistributions`) and run `./gradlew :composeApp:tasks --all` to confirm exact task names.

## What you need before you start

- A Firebase Admin service account key file (JSON)
  - Used by Export
  - File is selected from the UI
  - Stored locally as a path reference (not copied)
  - Verify in `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/credentials/DesktopCredentialsRepository.kt`

- A participant id
  - Enter in the UI
  - Used to build the Firestore `docRoot` when you do not override it
  - Verify in `composeApp/src/commonMain/kotlin/com/hdil/datacollection_researcher/config/AppConfig.kt` (`resolvedDocRoot()`)

## Where files are saved

The app uses a local app folder:
- `~/.datacollection_researcher`
  - Verify in `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/credentials/AppDirProvider.kt`

Outputs are written under:
- `~/.datacollection_researcher/output/<participantId>/`
  - Verify in `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/io/ParticipantOutputPaths.kt`

## Fast checklist

- Run the app
- Select Credentials (service account JSON)
- Enter `participantId`
- Step 1 - Run Export
- Step 2 - Run Analyze
- Step 3 - Run Excel
