# Cricket Darts Scorer — Android beta

Native Android shell for the compact, large-button HTML scorer. The original GitHub Pages PWA is separate and unchanged.

- App ID: `com.boonjabby.cricketdarts`
- Version: `1.0.0-beta01` (version code 1)
- Minimum Android 8.0 (API 26); compile and target Android 16 (API 36)
- Android Gradle Plugin 9.0.1 / Gradle 9.1.0 / JDK 17, matching the Racket Score Android project
- Fully offline, no INTERNET permission, no SDKs, analytics, accounts or ads
- Native keep-screen-on flag, system bar and cutout insets; single-screen portrait scorer
- App state saved in WebView local storage, including undo, with no backup

## Build and test

Open the `android/` directory in Android Studio. Install SDK 36, build tools 36.0.0 and JDK 17 when prompted. Sync Gradle, then run the app on an Android phone/emulator.

From this directory:
```shell
./gradlew :app:lintRelease :app:assembleDebug :app:bundleRelease
```

On Windows use `gradlew.bat` instead. Debug APK: `app/build/outputs/apk/debug/app-debug.apk`.
Unsigned AAB: `app/build/outputs/bundle/release/app-release.aab`. The unsigned AAB is **not** ready for Play Console upload until signed.

The Android beta GitHub Actions workflow builds and attaches these artifacts on pushes to main or manual runs.

## Sign the first Play release

As in the Racket Score project, keep the Android project alongside the PWA.
In Android Studio choose **Build → Generate Signed Bundle / APK → Android App Bundle**. Select the app module, create an upload key in a private location and choose the release build. Do not commit the keystore, passwords or properties to GitHub. Keep an encrypted backup separate from this repository. Select Play App Signing when first uploading a signed bundle to Play Console; retain the upload key for later releases. Android Studio produces a signed release AAB. Increase versionCode on each later Play upload.

See [Play Console checklist](play-store/PLAY_CONSOLE.md). Browser smoke tests use the bundled HTML; install the actual debug APK and check on your phone before signing.
