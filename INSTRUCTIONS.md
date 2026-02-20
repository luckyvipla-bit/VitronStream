# VitronStream: Android TV App Compilation & Sideloading Guide

Follow these steps to compile the project into an `.apk` file and install it on your Vitron TV.

## Prerequisites
1. **Node.js & npm/pnpm**: Installed on your development machine.
2. **Java Development Kit (JDK)**: Version 11 or 17.
3. **Android Studio**: To provide the Android SDK and build tools.
4. **Flutter/React Native Environment**: Ensure your environment is set up for Android development.

---

## Step 1: Project Setup
1. Clone or copy the provided codebase into a folder named `VitronStream`.
2. Open a terminal in the project root and install dependencies:
   ```bash
   pnpm install
   # OR
   npm install
   ```

## Step 2: Configure Android for TV
The project is already configured for Android TV, but ensure the following in `android/app/src/main/AndroidManifest.xml`:
- `android:banner` is set for the TV home screen.
- `android:isGame="false"` and `android:hardwareAccelerated="true"`.
- The `<intent-filter>` includes `android.intent.category.LEANBACK_LAUNCHER`.

## Step 3: Compile the APK
To generate a release-ready APK:
1. Navigate to the `android` folder:
   ```bash
   cd android
   ```
2. Run the Gradle build command:
   ```bash
   ./gradlew assembleRelease
   ```
3. Once finished, the APK will be located at:
   `android/app/build/outputs/apk/release/app-release.apk`

## Step 4: Sideloading onto Vitron TV
1. **Enable Developer Options on TV**:
   - Go to **Settings > Device Preferences > About**.
   - Scroll down to **Build** and click it 7 times until it says "You are now a developer".
2. **Enable Unknown Sources**:
   - Go to **Settings > Device Preferences > Security & Restrictions**.
   - Turn on **Unknown Sources**.
3. **Transfer the APK**:
   - Copy `app-release.apk` to a USB Drive.
   - Plug the USB Drive into your Vitron TV.
   - Use a File Manager app (like "File Commander" from the Play Store) to open the USB and click the `.apk` to install.
   - *Alternative*: Use the "Send Files to TV" app from the Play Store to send the APK wirelessly from your phone/PC.

## Step 5: Loading an Extension
1. Open the **VitronStream** app on your TV.
2. Navigate to **Settings** using your remote.
3. Enter the URL of your hosted `.js` extension (e.g., a GitHub Gist raw URL).
4. Click **Load Extension**.
5. Return to the **Home** screen to see your content!

---

### Pro Tip for D-Pad Navigation
If an element is not focusable, ensure it is wrapped in the `TVFocusable` component provided in the codebase. This component handles the `onFocus` and `onBlur` states specifically for Android TV remotes.
