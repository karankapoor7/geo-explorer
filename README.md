# Geo Explorer

A world geography app for kids aged about 6 to 12, written in SwiftUI for iPhone and iPad (iOS 17 or later).

## Open and run

1. Open `GeoExplorer.xcodeproj` in Xcode 16 or later.
2. Select the **GeoExplorer** target, open **Signing & Capabilities**, and choose your team. Change the bundle ID from `com.example.GeoExplorer` to one you own.
3. Pick an iPhone or iPad simulator (or your device) and press Run.

If the project doesn't open in your Xcode version, install [XcodeGen](https://github.com/yonaskolb/XcodeGen) and run `xcodegen` in this folder to rebuild it from `project.yml`.

## What's inside (v1)

- **Spin the Globe**: a 3D satellite globe (MapKit). Switch between continents, oceans and country flags, and tap any of them to hear its name and open its page.
- **Continents & Oceans**: all 7 continents and 5 oceans, each with a fun fact. Visiting a continent unlocks its countries.
- **Countries**: 50 well-known countries. Each card has the flag, capital, population, language, a greeting spoken in that language where possible, a famous place, an animal, a food, a fun fact, and a small map. Every fact can be tapped to hear it.
- **Games**: Flag Match, Capital Quiz, and Where in the World (which continent?). Easy, Medium and Hard levels use 2, 3 or 4 answer choices. Wrong answers just fade so kids can try again, and the hint button takes away a wrong answer.
- **My Passport**: a stamp for every country card opened, and 10 badges to earn.
- **Daily Challenge**: a mystery flag each day.
- **Pip the penguin**: a guide who reads messages aloud. Tap Pip to hear the message again.
- **Grown-ups area**: behind a multiplication question. Shows progress, best scores, speech settings and a reset button.

## Privacy and offline use

No ads, no in-app purchases, no accounts, no analytics and no network calls of its own. Progress is stored in `UserDefaults` on the device only. Speech uses the built-in iOS voices and works offline. Flags are emoji, so there are no image downloads. The only part that needs the internet is the satellite imagery on the globe and the small country maps, which come from Apple Maps; everything else works offline.

This makes the app a good fit for Apple's Kids Category. When you submit it, select the Kids Category age band (6 to 8 or 9 to 11), and answer the privacy questions with "Data not collected".

## Project layout

```
GeoExplorer/
  App/            App entry point
  Models/         Continents, oceans, countries, badges, quiz types
  Data/           GeoData.swift — all of the geography content
  Services/       Speech, saved progress, daily challenge
  Views/
    Components/   Theme, Pip, badge banner, flag tile
    Explore/      Globe, continents, oceans, countries, country card
    Games/        Game picker and quiz
    Passport/     Stamps and badges
    Parents/      Grown-up gate and dashboard
```

To add a country, add one line to `GeoData.countries` using its two-letter ISO code. The flag is built from the code automatically.

## Ideas for later

More countries, a drag-the-country-onto-the-map game, a landmark guessing game, real illustrations instead of emoji, and recorded voice-over for Pip.
