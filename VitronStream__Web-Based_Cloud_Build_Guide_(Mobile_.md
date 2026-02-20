# VitronStream: Web-Based Cloud Build Guide (Mobile Friendly)

Since you're using a mobile device and don't have a developer setup, follow these steps to trigger a cloud build using your web browser and get your final Android TV APK.

## Prerequisites
1.  **GitHub Account**: [Sign up here](https://github.com/join) if you don't have one.
2.  **Expo Account**: [Sign up here](https://expo.dev/signup) if you don't have one.

---

## Step 1: Upload the Project to GitHub
1.  **Create a New Repository**:
    *   Go to [GitHub.com](https://github.com) in your browser.
    *   Click the **+** icon in the top right and select **New repository**.
    *   Name it `VitronStream` and set it to **Private** (recommended).
    *   Click **Create repository**.
2.  **Upload the Files**:
    *   On the new repository page, click the **uploading an existing file** link.
    *   Unzip the `VitronStream_Project.zip` file on your phone.
    *   Select and upload all the files from the `VitronStream` folder.
    *   Click **Commit changes**.

## Step 2: Connect GitHub to Expo
1.  **Go to Expo Dashboard**:
    *   Log in to [Expo.dev](https://expo.dev).
2.  **Create a New Project**:
    *   Click **Create a project** or the **+** icon.
    *   Select **Import from GitHub**.
    *   Authorize Expo to access your GitHub account if prompted.
    *   Select the `VitronStream` repository you just created.

## Step 3: Trigger the Cloud Build
1.  **Go to the Build Section**:
    *   In your Expo project dashboard, click **Build** in the left sidebar.
2.  **Configure the Build**:
    *   Select **Android** as the platform.
    *   For **Build profile**, select **preview** (this is configured to generate a standalone APK).
3.  **Start the Build**:
    *   Click **Start build**.
    *   Expo will now start a cloud server to compile your project. This usually takes 5-10 minutes.

## Step 4: Download the APK
1.  **Wait for Completion**:
    *   You can watch the progress on the build page.
2.  **Download**:
    *   Once the build is finished, a **Download** button will appear.
    *   Click it to download the `app-release.apk` directly to your phone.

## Step 5: Sideload to Your TV
1.  **Transfer to TV**:
    *   Use the **Send Files to TV** app (available on the Play Store for both your phone and TV) to send the APK wirelessly.
2.  **Install**:
    *   Open the APK on your TV and follow the prompts to install.

---

### Important Note for Android TV
The `app.json` file is already configured with the `LEANBACK_LAUNCHER` intent filter, which ensures the app appears in the Android TV home screen's app drawer.
