# Google Play Console beta preparation

## App setup
- App name: Cricket Darts Scorer
- Package/application ID: com.boonjabby.cricketdarts
- Default language: English (Australia)
- App or game: App
- Category: Sports
- Free; no ads, accounts, payment or internet permission
- Version 1.0.0-beta01, version code 1
- Privacy policy URL (verify public access before submitting): https://boonjabby.github.io/Cricket-Darts-Scorer/privacy.html
- Support website: https://github.com/boonjabby/Cricket-Darts-Scorer
- Support email: enter your own valid developer contact email in Play Console.

## Listing
Short description (under 80 characters):
Keep Cricket darts scores fast, offline and on one screen.

Full description:
Keep your eyes on the dartboard instead of doing the maths. Cricket Darts Scorer is a simple, offline scorekeeper for two players.

Tap the target, then Single, Double, Triple or Miss. The scorer automatically handles marks, overflow points, closed numbers and three-dart turns. Both scores and all seven targets stay visible on one portrait screen, with large buttons for quick entry.

• Editable player names
• Standard Cricket numbers 20–15 and Bull
• Single and double Bull scoring
• Automatic turns, undo and end turn
• Greyed-out targets when both players close them
• Resumes your unfinished game on the same device
• Confetti when someone wins
• Keeps the screen awake while playing
• No sign-in, ads or internet connection needed

Release notes:
Initial beta: two-player Cricket scoring, large dart entry buttons, correct overflow scoring, local save/restore, undo, screen wake and win confetti.

## App content declarations (review against the actual build before submitting)
- App access: all features available without special access or login.
- Ads: no.
- Data safety: no data collected or shared by this Android app; names, scores and marks remain on-device. No third-party SDKs or network access.
- Privacy policy: use the publicly accessible URL above.
- Target audience, content rating and other declarations: complete the console questionnaires honestly based on the actual app; do not choose settings merely to bypass checks.
- Android 16/API 36 target SDK. No native shared libraries; this is Java plus HTML, using the system WebView.

## Closed beta
1. Create the new app in Play Console.
2. Complete required app content and store listing fields. Upload the 512×512 icon, 1024×500 feature graphic, and actual screenshots.
3. Sign the release AAB with your upload key and enroll in Play App Signing.
4. Start with Internal testing to install on your own phone if desired; then choose Testing → Closed testing and create a release.
5. Upload the signed AAB, enter release notes, add testers, review and roll out to the closed test.
6. Share the opt-in link. Where Google's new personal-developer-account requirements apply, retain at least 12 testers opted in continuously for 14 days, then apply for production access. Actual Play Console account state governs eligibility.

Official docs:
- https://support.google.com/googleplay/android-developer/answer/11926878
- https://support.google.com/googleplay/android-developer/answer/14151465
- https://developer.android.com/studio/publish/app-signing

## Physical test checklist
- Launch in airplane mode, kill and reopen during turn, check names/score/marks/dart count.
- Double Bull adds 2 marks; triple Bull unavailable; triple 20 closes 20 in one dart.
- Overflow points only while opponent is still open.
- Closed row is struck through and disabled; next available target is selected.
- Three darts (including misses) switch turns once; Undo restores the previous turn and marks.
- Win modal, confetti, undo winning dart, and completed game recovery work.
- Screen stays awake; buttons and both scores fit on portrait phone including system insets.
- Test keyboard, gesture navigation, tablet/landscape and a short-screen handset.
- No data or network permission requested.
