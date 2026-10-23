import SwiftUI
import MapKit

/// Everything about one country: flag, capital, people, language, a greeting, a landmark, an animal and a food.
struct CountryCardView: View {
    let country: Country
    @Environment(ProgressStore.self) private var progress
    @State private var justStamped = false

    private let columns = [GridItem(.adaptive(minimum: 150), spacing: 14)]

    var body: some View {
        ScrollView {
            VStack(spacing: 20) {
                header

                MascotBubble(message: country.funFact)

                Button {
                    Speaker.shared.speak([
                        ("In \(country.name), people say", "en-US"),
                        (country.greeting, country.greetingVoice)
                    ])
                } label: {
                    Label("Say hello: \(country.greeting)", systemImage: "hand.wave.fill")
                }
                .buttonStyle(KidButtonStyle(color: country.continent.color))

                LazyVGrid(columns: columns, spacing: 14) {
                    fact("🏛️", "Capital city", country.capital)
                    fact("👨‍👩‍👧‍👦", "People", country.population)
                    fact("🗣️", "Language", country.language)
                    fact(country.continent.info.emoji, "Continent", country.continent.name)
                    fact(country.landmark.emoji, "Famous place", country.landmark.name)
                    fact(country.animal.emoji, "Animal", country.animal.name)
                    fact(country.food.emoji, "Yummy food", country.food.name)
                }

                Map(initialPosition: .region(MKCoordinateRegion(
                    center: country.coordinate,
                    span: MKCoordinateSpan(latitudeDelta: 40, longitudeDelta: 40)
                ))) {
                    Marker(country.name, coordinate: country.coordinate)
                        .tint(country.continent.color)
                }
                .mapStyle(.hybrid)
                .frame(height: 220)
                .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
                .allowsHitTesting(false)
                .accessibilityLabel("Map showing where \(country.name) is")
            }
            .padding()
        }
        .skyBackground()
        .navigationTitle(country.name)
        .navigationBarTitleDisplayMode(.inline)
        .onAppear {
            if progress.stamp(country) {
                withAnimation(.spring(response: 0.4, dampingFraction: 0.5).delay(0.4)) {
                    justStamped = true
                }
            }
        }
    }

    private var header: some View {
        VStack(spacing: 6) {
            Text(country.flag)
                .font(.system(size: 120))
                .accessibilityHidden(true)
            SpeakableTitle(text: country.name)
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical)
        .background(country.continent.color.opacity(0.2), in: RoundedRectangle(cornerRadius: 28, style: .continuous))
        .overlay(alignment: .topTrailing) {
            if progress.hasStamp(country) {
                Text("STAMPED")
                    .font(.kid(.caption, weight: .heavy))
                    .foregroundStyle(Color.red)
                    .padding(.horizontal, 10)
                    .padding(.vertical, 6)
                    .overlay(RoundedRectangle(cornerRadius: 8).strokeBorder(.red, lineWidth: 3))
                    .rotationEffect(.degrees(-12))
                    .scaleEffect(justStamped ? 1.3 : 1)
                    .padding(12)
            }
        }
    }

    private func fact(_ emoji: String, _ title: String, _ value: String) -> some View {
        Button {
            Speaker.shared.speak("\(title): \(value)")
        } label: {
            VStack(spacing: 6) {
                Text(emoji).font(.system(size: 40))
                Text(title)
                    .font(.kid(.subheadline, weight: .semibold))
                    .foregroundStyle(.secondary)
                Text(value)
                    .font(.kid(.headline))
                    .foregroundStyle(.primary)
                    .multilineTextAlignment(.center)
                    .minimumScaleFactor(0.8)
            }
            .frame(maxWidth: .infinity, minHeight: 130)
            .kidCard(country.continent.color)
        }
        .buttonStyle(SquishButtonStyle())
        .accessibilityLabel("\(title): \(value)")
    }
}
