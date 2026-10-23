import SwiftUI

struct HomeView: View {
    @Environment(ProgressStore.self) private var progress
    @State private var showParents = false

    private let columns = [GridItem(.adaptive(minimum: 160), spacing: 16)]

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 20) {
                    MascotBubble(message: greeting)

                    DailyChallengeCard()

                    LazyVGrid(columns: columns, spacing: 16) {
                        tile("Spin the Globe", "🌍", .blue) { WorldMapView() }
                        tile("Continents & Oceans", "🗺️", .green) { ContinentsView() }
                        tile("Countries", "🚩", .orange) { CountriesView() }
                        tile("Games", "🎮", .purple) { GamesView() }
                        tile("My Passport", "🛂", .pink) { PassportView() }
                    }
                }
                .padding()
            }
            .skyBackground()
            .navigationTitle("Geo Explorer")
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button {
                        showParents = true
                    } label: {
                        Label("Grown-ups", systemImage: "lock.fill")
                            .labelStyle(.titleAndIcon)
                            .font(.kid(.footnote))
                    }
                }
            }
            .sheet(isPresented: $showParents) {
                ParentAreaView()
                    .environment(progress)
            }
        }
        .badgeBanner()
    }

    private var greeting: String {
        let stamps = progress.data.stampedCountries.count
        if stamps == 0 {
            return "Hi, I'm Pip! Let's explore the world together. Tap the globe to start!"
        }
        return "Welcome back, explorer! You have \(stamps) passport \(stamps == 1 ? "stamp" : "stamps"). Where shall we go today?"
    }

    private func tile<Destination: View>(
        _ title: String, _ emoji: String, _ color: Color,
        @ViewBuilder destination: @escaping () -> Destination
    ) -> some View {
        NavigationLink {
            destination()
        } label: {
            VStack(spacing: 8) {
                Text(emoji).font(.system(size: 60))
                Text(title)
                    .font(.kid(.title3))
                    .foregroundStyle(.white)
                    .multilineTextAlignment(.center)
                    .lineLimit(2)
                    .minimumScaleFactor(0.8)
            }
            .frame(maxWidth: .infinity, minHeight: 150)
            .padding(8)
            .background(color.gradient, in: RoundedRectangle(cornerRadius: 28, style: .continuous))
            .shadow(color: color.opacity(0.3), radius: 6, y: 4)
        }
        .buttonStyle(SquishButtonStyle())
        .simultaneousGesture(TapGesture().onEnded { Speaker.shared.speak(title) })
    }
}

/// Today's mystery flag. Tapping it reveals the country card.
struct DailyChallengeCard: View {
    @Environment(ProgressStore.self) private var progress
    private let challenge = DailyChallenge.today()

    var body: some View {
        let done = progress.isDailyDone(challenge)
        NavigationLink {
            CountryCardView(country: challenge.country)
                .onAppear { progress.completeDaily(challenge) }
        } label: {
            HStack(spacing: 16) {
                Text(challenge.country.flag)
                    .font(.system(size: 64))
                VStack(alignment: .leading, spacing: 4) {
                    Text("Daily Challenge")
                        .font(.kid(.headline))
                        .foregroundStyle(.secondary)
                    Text(done ? "You found \(challenge.country.name)! ⭐" : "Whose flag is this? Tap to find out!")
                        .font(.kid(.title3))
                        .foregroundStyle(.primary)
                        .multilineTextAlignment(.leading)
                }
                Spacer(minLength: 0)
                Image(systemName: done ? "star.fill" : "questionmark.circle.fill")
                    .font(.largeTitle)
                    .foregroundStyle(done ? .yellow : .orange)
            }
            .kidCard(.yellow)
        }
        .buttonStyle(SquishButtonStyle())
    }
}

#Preview {
    HomeView().environment(ProgressStore())
}
