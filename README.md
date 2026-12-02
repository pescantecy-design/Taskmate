# Taskmate

Your Tasks. Your Team. Your Success.

This repository has the Taskmate web app and its Android APK build.

## Where things are

- `index.html`: the Taskmate app. This is the only file to edit. GitHub Pages serves it as the website, and the APK build copies it in.
- `icon-192.png`, `logo.png`: app images used by `index.html`.
- `www/`: files packed into the APK (manifest and service worker). The build copies the images and `index.html` here.
- `resources/icon.png`: app icon source (1024 × 1024). The build makes the Android icons from it.
- `tests/money.test.js`: money-math tests (`npm test`).
- `.github/workflows/build-apk.yml`: builds the APK on GitHub.
- `capacitor.config.json`, `package.json`: app name, ID and Capacitor versions.

## Website

https://pescantecy-design.github.io/Taskmate/

## Android APK

Every push to `main` builds the APK. Open the **Actions** tab, open the latest run, and download
**taskmate-debug-apk**. Install `app-debug.apk` on your phone and allow installs from this source.
