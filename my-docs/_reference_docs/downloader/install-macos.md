---
sidebar_label: Install (macOS)
sidebar_position: 1
---

# Install (macOS)

This tool is a Desktop app built with Compose Multiplatform (JVM).

## Option A - Run from source (recommended for developers)

1) Install a JDK
- JDK version: TBD
- Verify in `gradle/libs.versions.toml` and/or Gradle toolchain settings (if any).

2) Clone the repo
- TBD

3) Run the app

- `./gradlew :composeApp:run`

This command is listed in `README.md`.

## Option B - Build a macOS app (DMG)

Compose Desktop is configured to build a DMG:
- Verify in `composeApp/build.gradle.kts` (`TargetFormat.Dmg`)

The exact packaging task name can be checked via:
- `./gradlew :composeApp:tasks --all`

Common task names are:
- `:composeApp:packageDmg`
- `:composeApp:packageDistributionForCurrentOS`

These task names are standard Compose Desktop tasks.
- If they differ in your build, use the list from `:composeApp:tasks --all`.

## Where the app stores local files

The app saves configs and outputs in:
- `~/.datacollection_researcher`

See:
- `composeApp/src/jvmMain/kotlin/com/hdil/datacollection_researcher/credentials/AppDirProvider.kt`
