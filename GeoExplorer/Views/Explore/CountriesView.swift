import SwiftUI

struct CountriesView: View {
    @Environment(ProgressStore.self) private var progress
    @State private var filter: ContinentID?
    @State private var pipMessage = "Tap a flag to learn about a country. Locked ones open when you visit their continent!"

    private let columns = [GridItem(.adaptive(minimum: 140), spacing: 14)]

    private var shown: [Country] {
        guard let filter else { return GeoData.countries }
        return GeoData.countries(in: filter)
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                MascotBubble(message: pipMessage)

                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 10) {
                        chip("All", "🌐", .gray, selected: filter == nil) { filter = nil }
                        ForEach(ContinentID.allCases.filter { !GeoData.countries(in: $0).isEmpty }) { id in
                            chip(id.name, id.info.emoji, id.color, selected: filter == id) { filter = id }
                        }
                    }
                    .padding(.vertical, 4)
                }

                LazyVGrid(columns: columns, spacing: 14) {
                    ForEach(shown) { country in
                        if progress.isUnlocked(country) {
                            NavigationLink {
                                CountryCardView(country: country)
                            } label: {
                                FlagTile(country: country, stamped: progress.hasStamp(country))
                            }
                            .buttonStyle(SquishButtonStyle())
                        } else {
                            NavigationLink {
                                ContinentDetailView(continent: country.continent.info)
                            } label: {
                                FlagTile(country: country, locked: true)
                            }
                            .buttonStyle(SquishButtonStyle())
                            .simultaneousGesture(TapGesture().onEnded {
                                pipMessage = "That one is in \(country.continent.name). Let's visit \(country.continent.name) to unlock it!"
                            })
                        }
                    }
                }
            }
            .padding()
        }
        .skyBackground()
        .navigationTitle("Countries")
    }

    private func chip(_ title: String, _ emoji: String, _ color: Color, selected: Bool, action: @escaping () -> Void) -> some View {
        Button {
            action()
            Speaker.shared.speak(title)
        } label: {
            Text("\(emoji) \(title)")
                .font(.kid(.headline))
                .padding(.horizontal, 16)
                .padding(.vertical, 12)
                .foregroundStyle(selected ? Color.white : Color.primary)
                .background(selected ? AnyShapeStyle(color.gradient) : AnyShapeStyle(Color(.secondarySystemGroupedBackground)), in: Capsule())
                .overlay(Capsule().strokeBorder(color, lineWidth: 2))
        }
        .buttonStyle(SquishButtonStyle())
    }
}
