import SwiftUI

struct ContinentsView: View {
    @Environment(ProgressStore.self) private var progress
    private let columns = [GridItem(.adaptive(minimum: 160), spacing: 16)]

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                MascotBubble(message: "The world has 7 continents and 5 oceans. Tap one to visit!")

                sectionTitle("7 Continents")
                LazyVGrid(columns: columns, spacing: 16) {
                    ForEach(GeoData.continents) { continent in
                        NavigationLink {
                            ContinentDetailView(continent: continent)
                        } label: {
                            placeCard(emoji: continent.emoji, name: continent.name,
                                      color: continent.id.color, visited: progress.isVisited(continent.id))
                        }
                        .buttonStyle(SquishButtonStyle())
                    }
                }

                sectionTitle("5 Oceans")
                LazyVGrid(columns: columns, spacing: 16) {
                    ForEach(GeoData.oceans) { ocean in
                        NavigationLink {
                            OceanDetailView(ocean: ocean)
                        } label: {
                            placeCard(emoji: ocean.emoji, name: ocean.name,
                                      color: .blue, visited: progress.isVisited(ocean))
                        }
                        .buttonStyle(SquishButtonStyle())
                    }
                }
            }
            .padding()
        }
        .skyBackground()
        .navigationTitle("Continents & Oceans")
    }

    private func sectionTitle(_ text: String) -> some View {
        Text(text).font(.kid(.title2))
    }

    private func placeCard(emoji: String, name: String, color: Color, visited: Bool) -> some View {
        VStack(spacing: 6) {
            Text(emoji).font(.system(size: 54))
            Text(name)
                .font(.kid(.headline))
                .foregroundStyle(.primary)
                .multilineTextAlignment(.center)
        }
        .frame(maxWidth: .infinity, minHeight: 120)
        .kidCard(color)
        .overlay(alignment: .topTrailing) {
            if visited {
                Image(systemName: "checkmark.seal.fill")
                    .font(.title2)
                    .foregroundStyle(.green)
                    .padding(8)
            }
        }
    }
}

struct ContinentDetailView: View {
    let continent: Continent
    @Environment(ProgressStore.self) private var progress
    private let columns = [GridItem(.adaptive(minimum: 140), spacing: 14)]

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                VStack(spacing: 8) {
                    Text(continent.emoji).font(.system(size: 90))
                    SpeakableTitle(text: continent.name)
                    Text(continent.size)
                        .font(.kid(.headline, weight: .medium))
                        .foregroundStyle(.secondary)
                }
                .frame(maxWidth: .infinity)
                .padding(.vertical)
                .background(continent.id.color.opacity(0.2), in: RoundedRectangle(cornerRadius: 28, style: .continuous))

                MascotBubble(message: continent.funFact)

                if continent.countries.isEmpty {
                    Text("No countries here, just ice, scientists and penguins! 🐧❄️")
                        .font(.kid(.title3))
                        .kidCard(continent.id.color)
                } else {
                    Text("Countries to explore")
                        .font(.kid(.title2))
                    LazyVGrid(columns: columns, spacing: 14) {
                        ForEach(continent.countries) { country in
                            NavigationLink {
                                CountryCardView(country: country)
                            } label: {
                                FlagTile(country: country, stamped: progress.hasStamp(country))
                            }
                            .buttonStyle(SquishButtonStyle())
                        }
                    }
                }
            }
            .padding()
        }
        .skyBackground()
        .navigationTitle(continent.name)
        .navigationBarTitleDisplayMode(.inline)
        .onAppear { progress.visit(continent.id) }
    }
}

struct OceanDetailView: View {
    let ocean: Ocean
    @Environment(ProgressStore.self) private var progress

    var body: some View {
        ScrollView {
            VStack(spacing: 20) {
                VStack(spacing: 8) {
                    Text(ocean.emoji).font(.system(size: 90))
                    SpeakableTitle(text: ocean.name)
                }
                .frame(maxWidth: .infinity)
                .padding(.vertical)
                .background(Color.blue.opacity(0.2), in: RoundedRectangle(cornerRadius: 28, style: .continuous))

                MascotBubble(message: ocean.funFact)
            }
            .padding()
        }
        .skyBackground()
        .navigationTitle(ocean.name)
        .navigationBarTitleDisplayMode(.inline)
        .onAppear { progress.visit(ocean) }
    }
}

/// A big title with a speaker button that reads it aloud.
struct SpeakableTitle: View {
    let text: String
    var language = "en-US"

    var body: some View {
        Button {
            Speaker.shared.speak(text, language: language)
        } label: {
            HStack(spacing: 10) {
                Text(text)
                    .font(.kid(.largeTitle, weight: .heavy))
                    .multilineTextAlignment(.center)
                Image(systemName: "speaker.wave.2.fill")
                    .font(.title2)
            }
            .foregroundStyle(.primary)
        }
        .buttonStyle(SquishButtonStyle())
        .accessibilityLabel("Hear \(text)")
    }
}
