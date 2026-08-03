# Cricket Darts Scorer

A fast, installable two-player Cricket darts scorer. It works as a normal website, can be added to a phone's home screen, and continues working without internet after the first successful visit.

## Features

- Two editable player names
- Standard Cricket targets: 20–15 and Bull
- **Simple mode:** one tap records one mark and one dart
- **Advanced mode:** direct Single, Double, and Triple entry (Bull has Single and Double)
- Correct overflow scoring
- Rows automatically grey out, strike through, and lock when both players close them
- Automatic three-dart turns and round counter
- Miss button, undo, new game, and automatic winner detection
- Automatic local save and restore
- Installable Progressive Web App (PWA)
- Fully usable offline after the first online load
- No build tools, dependencies, accounts, or external services

## Open URL on Chrome or Safari

https://boonjabby.github.io/Cricket-Darts-Scorer/

## Install on a phone

Visit the GitHub Pages address once while connected to the internet.

### Android

Open the address in Chrome, then tap **Install app** in the scorer or choose **Install app / Add to Home screen** from Chrome's menu.

### iPhone or iPad

Open the address in Safari, tap **Share**, then choose **Add to Home Screen**.

After installation and the first complete load, the scorer launches full-screen and works offline. Scores and unfinished games remain stored only on that device.

## Updating the app

Edit the files, commit, and push to `main`. GitHub Pages redeploys automatically.

For any update that changes app files, also change the cache name at the top of `service-worker.js`, for example:

```js
const CACHE='cricket-scorer-github-v2';
```

This prompts installed copies to replace the old offline cache. Users may need to close and reopen the app after the new deployment completes.

## Run locally

Opening `index.html` directly is enough to use and test the scorer, but install and service-worker features require HTTPS or localhost.

For a full local PWA test, serve this folder through any small local web server and visit the address it provides.

## File structure

```text
cricket-darts-scorer/
├── .github/
│   └── workflows/
│       └── pages.yml
├── docs/
│   └── GITHUB_PAGES_SETUP.md
├── icons/
│   ├── icon-192.png
│   └── icon-512.png
├── .gitignore
├── .nojekyll
├── index.html
├── LICENSE
├── manifest.webmanifest
├── README.md
└── service-worker.js
```

## Privacy

The scorer has no analytics, advertising, login, or server database. Game data is saved in the browser's local storage on the device being used.

## Licence

MIT — see [LICENSE](LICENSE).
