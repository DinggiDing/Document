---
sidebar_label: Install (Windows)
sidebar_position: 2
---

# Install (Windows)

This tool is a Desktop app built with Compose Multiplatform (JVM).

## Option A - Run from source

1) Install a JDK
- JDK version: TBD
- Verify in `gradle/libs.versions.toml` and/or Gradle toolchain settings.

2) Clone the repo
- TBD

3) Run the app

- `./gradlew.bat :composeApp:run`

This command is listed in `README.md`.

## Option B - Build a Windows installer (MSI)

Compose Desktop is configured to build an MSI:
- Verify in `composeApp/build.gradle.kts` (`TargetFormat.Msi`)

The exact packaging task name can be checked via:
- `./gradlew.bat :composeApp:tasks --all`

Common task names are:
- `:composeApp:packageMsi`
- `:composeApp:packageDistributionForCurrentOS`

## Where the app stores local files

The app saves configs and outputs in:
- `%USERPROFILE%\\.datacollection_researcher`

See:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/credentials/AppDirProvider.kt`
