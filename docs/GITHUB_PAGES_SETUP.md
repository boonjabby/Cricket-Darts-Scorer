# GitHub Pages setup checklist

Use this checklist after uploading the project to GitHub.

## Repository

- [ ] `index.html` is visible at the repository root.
- [ ] The `icons` folder contains both PNG files.
- [ ] `.github/workflows/pages.yml` is present.
- [ ] The default branch is named `main`.

## Pages configuration

- [ ] Open **Settings → Pages**.
- [ ] Set **Source** to **GitHub Actions**.
- [ ] Open **Actions** and confirm the Pages deployment completed successfully.
- [ ] Open the published `github.io` address.

## Phone installation test

- [ ] Load the published app once with internet access.
- [ ] Add it to the home screen.
- [ ] Launch it from the new home-screen icon.
- [ ] Enter a few darts and close the app.
- [ ] Turn off internet access and reopen it.
- [ ] Confirm the scorer loads and the unfinished game is restored.

## Troubleshooting

### The site shows a 404

Confirm Pages is enabled, the workflow succeeded, and `index.html` is at the repository root. A project repository uses `/repository-name/` at the end of its address.

### Install app is not shown

Open the published HTTPS `github.io` address rather than a downloaded local HTML file. On iPhone and iPad, installation is performed through Safari's **Share → Add to Home Screen** menu rather than an automatic prompt.

### An update does not appear

Increment the `CACHE` name in `service-worker.js`, push again, wait for Pages deployment to finish, and then fully close and reopen the installed app.

### Offline mode does not work yet

The app must finish loading from GitHub Pages at least once before it can cache all required files for offline use.
