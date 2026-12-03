# Atlas Rush (React Native / Expo)

A React Native version of Atlas Rush, the swipe-up geography quiz, so you can try it on your own phone with the free **Expo Go** app. No Xcode or Apple developer account needed.

The SwiftUI version of Atlas Rush (the `AtlasRush/` folder, on its own branch) and the kids app at the repo root are untouched. This folder is separate.

## What's in it

- Swipe-up card feed: tap an answer, read the fun fact, swipe up for the next card (swiping is locked until you answer)
- Daily Puzzle: 10 cards, the same for everyone each day, with streaks and a share button
- For You (endless mix), 60s Blitz, Survival (3 lives), Weak Spots
- 8 topics: outlines, flags, number plates, wonders, food, currency, capitals, skylines
- "You" tab: streaks, bests, accuracy per topic and a tappable world mastery map
- Progress is saved on the phone only

The questions use the same data as the SwiftUI app: `src/data/countries.json` (Natural Earth shapes, public domain), and `plates.json` / `trivia.json`, made from the Swift files by `tools/convert_swift_data.py`.

## Run it on your phone

You need a computer (Mac or Windows) and your phone on the **same Wi-Fi**.

1. **Install Expo Go** on your phone from the App Store or Google Play.
2. **Install Node.js** on your computer: go to https://nodejs.org, download the **LTS** version and install it.
3. **Get the code.** On GitHub, open the repo, switch to this branch, click **Code → Download ZIP**, and unzip it. (Or `git clone` it if you use git.)
4. **Open a terminal in this folder.**
   - Mac: open **Terminal**, type `cd ` (with a space), drag the `AtlasRushExpo` folder into the window, press Enter.
   - Windows: open the `AtlasRushExpo` folder in File Explorer, click the address bar, type `cmd`, press Enter.
5. **Install the app's packages** (first time only, takes a minute or two):
   ```
   npm install
   ```
6. **Start it:**
   ```
   npx expo start
   ```
   A big QR code appears in the terminal.
7. **Scan the QR code.**
   - iPhone: open the normal **Camera** app, point it at the QR code, tap the banner that says "Open in Expo Go".
   - Android: open **Expo Go** and tap **Scan QR code**.

The app loads on your phone. Keep the terminal open while you play. Press `Ctrl + C` in the terminal to stop.

### If it doesn't connect

- Make sure the phone and computer are on the same Wi-Fi (not a guest network).
- Or start it with a tunnel instead, which works across networks: `npx expo start --tunnel` (say yes if it asks to install something).
- If Expo Go says the project needs a different SDK version, update Expo Go from the app store. This project uses **Expo SDK 58**.

## For developers

- `npx tsc --noEmit` type checks the code.
- `App.tsx` holds the two tabs (Play, You) and opens the feed.
- `src/engine/` has the question builder, game session (scoring, lives, blitz timer) and the saved progress.
- `src/screens/` and `src/components/` are the UI.
- The daily puzzle uses its own seeded random generator, so its questions differ from the SwiftUI app's daily puzzle on the same day.
