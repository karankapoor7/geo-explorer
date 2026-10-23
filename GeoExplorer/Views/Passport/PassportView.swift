import SwiftUI

/// The child's passport: a stamp for every country explored, plus badges.
struct PassportView: View {
    @Environment(ProgressStore.self) private var progress

    private let stampColumns = [GridItem(.adaptive(minimum: 90), spacing: 12)]
    private let badgeColumns = [GridItem(.adaptive(minimum: 150), spacing: 12)]

    var body: some View {
        let stamps = progress.data.stampedCountries.count
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                HStack(spacing: 16) {
                    Text("🛂").font(.system(size: 64))
                    VStack(alignment: .leading) {
                        Text("My Passport").font(.kid(.largeTitle, weight: .heavy))
                        Text("\(stamps) of \(GeoData.countries.count) stamps")
                            .font(.kid(.title3, weight: .semibold))
                            .foregroundStyle(.secondary)
                    }
                }
                ProgressView(value: Double(stamps), total: Double(GeoData.countries.count))
                    .tint(.pink)
                    .scaleEffect(y: 2.5)

                MascotBubble(message: stamps == 0
                             ? "Open a country card to get your first stamp!"
                             : "Look at all your stamps! Can you collect them all?")

                Text("Badges").font(.kid(.title2))
                LazyVGrid(columns: badgeColumns, spacing: 12) {
                    ForEach(Badge.allCases) { badge in
                        badgeCard(badge, earned: progress.data.badges.contains(badge))
                    }
                }

                ForEach(ContinentID.allCases.filter { !GeoData.countries(in: $0).isEmpty }) { continent in
                    Text("\(continent.info.emoji) \(continent.name)").font(.kid(.title2))
                    LazyVGrid(columns: stampColumns, spacing: 12) {
                        ForEach(GeoData.countries(in: continent)) { country in
                            stamp(country)
                        }
                    }
                }
            }
            .padding()
        }
        .skyBackground()
        .navigationTitle("My Passport")
        .navigationBarTitleDisplayMode(.inline)
    }

    @ViewBuilder
    private func stamp(_ country: Country) -> some View {
        if progress.hasStamp(country) {
            NavigationLink {
                CountryCardView(country: country)
            } label: {
                VStack(spacing: 2) {
                    Text(country.flag).font(.system(size: 40))
                    Text(country.name)
                        .font(.kid(.caption))
                        .foregroundStyle(.primary)
                        .lineLimit(2)
                        .minimumScaleFactor(0.7)
                        .multilineTextAlignment(.center)
                }
                .frame(maxWidth: .infinity, minHeight: 90)
                .padding(6)
                .overlay(
                    RoundedRectangle(cornerRadius: 16)
                        .strokeBorder(country.continent.color, style: StrokeStyle(lineWidth: 3, dash: [6, 3]))
                )
                .rotationEffect(.degrees(Double(country.id.unicodeScalars.reduce(0) { $0 + Int($1.value) } % 9) - 4))
            }
            .buttonStyle(SquishButtonStyle())
            .accessibilityLabel("\(country.name) stamp")
        } else {
            Text("?")
                .font(.kid(.title, weight: .heavy))
                .foregroundStyle(.secondary)
                .frame(maxWidth: .infinity, minHeight: 90)
                .padding(6)
                .overlay(
                    RoundedRectangle(cornerRadius: 16)
                        .strokeBorder(Color.secondary.opacity(0.4), style: StrokeStyle(lineWidth: 2, dash: [4, 4]))
                )
                .accessibilityLabel("Empty stamp space")
        }
    }

    private func badgeCard(_ badge: Badge, earned: Bool) -> some View {
        Button {
            Speaker.shared.speak(earned ? "\(badge.title)! You earned this badge." : "\(badge.title). \(badge.howToEarn) to earn it.")
        } label: {
            VStack(spacing: 4) {
                Text(earned ? badge.emoji : "🔒").font(.system(size: 40))
                    .grayscale(earned ? 0 : 1)
                Text(badge.title).font(.kid(.headline)).foregroundStyle(.primary)
                Text(badge.howToEarn)
                    .font(.kid(.caption, weight: .medium))
                    .foregroundStyle(.secondary)
                    .multilineTextAlignment(.center)
            }
            .frame(maxWidth: .infinity, minHeight: 130)
            .kidCard(earned ? .yellow : .gray)
            .opacity(earned ? 1 : 0.7)
        }
        .buttonStyle(SquishButtonStyle())
    }
}
