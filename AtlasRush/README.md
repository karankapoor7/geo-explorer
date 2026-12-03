# Atlas Rush

A geography guessing game for grown-ups, built in SwiftUI. It is a separate app from the kids' app
(Geo Explorer) and lives in its own folder with its own Xcode project.

The heart of the app is a **swipe-up card feed**: every question is a full-screen card. Tap an
answer, read the quick fun fact, then swipe up for the next card. The background changes colour
with each topic.

## What's in v1

- **Daily Puzzle**: 10 mixed cards, the same for everyone each day, with a streak and a shareable
  emoji result (🟩🟥).
- **For You feed**: endless mixed cards. Now and then it slips in a country you tend to miss.
- **60s Blitz**: as many as you can in a minute; cards move on by themselves.
- **Survival**: endless until you lose 3 lives.
- **Weak Spots**: only the countries you keep getting wrong.
- **Topics**: Outlines (197 country shapes), Flags (both ways round), Number Plates (38 stylised
  plates), Wonders (60 famous places), Food (45 dishes), Currency, Capitals, Skylines (30 cities).
- **You tab**: mastery map of the world coloured by how well you know each country (tap one for
  details), bests, accuracy per topic.

Everything is offline and saved on the device. No accounts, no ads SDK, no tracking.

## Run it on your Mac

1. Open `AtlasRush/AtlasRush.xcodeproj` in Xcode (double-click it in Finder).
2. At the top of Xcode, pick an iPhone simulator, for example "iPhone 17".
3. Press the ▶ Run button (or Cmd+R).

To run on your own iPhone: plug it in, pick it at the top, then in the project settings under
"Signing & Capabilities" choose your Apple ID as the Team and change the Bundle Identifier from
`com.example.AtlasRush` to something unique like `com.yourname.AtlasRush`.

## Where things are

| Folder | What it holds |
| --- | --- |
| `AtlasRush/App` | App entry point and the two tabs |
| `AtlasRush/Engine` | Game modes, question builder, play session |
| `AtlasRush/Content` | Plates, wonders, food and skyline questions (easy to add more) |
| `AtlasRush/Resources/countries.json` | 197 countries: shapes, capitals, currencies, fun facts |
| `AtlasRush/Views/Feed` | The swipe-up card feed |
| `tools/` | Python script that rebuilds `countries.json` |

## Images and licensing

No photos are used, so there is nothing to license:

- Country shapes come from [Natural Earth](https://www.naturalearthdata.com/) 1:50m data, which is
  public domain. Rebuild with `python3 tools/build_countries.py ne_50m_admin_0_countries.geojson`
  (needs `pip install shapely`).
- Flags are emoji built from country codes.
- Number plates are drawn in code as stylised designs. Real plates vary by region and year.
- Wonders, food and skylines are clue cards (emoji plus a description).

## Ideas for later

Live 1v1, street-view and audio rounds, licensed photos for landmarks and skylines, harder
"name only" cards, Game Center leaderboards, and ads (no ad SDK is included in v1).
