import SwiftUI

/// "You" tab: streaks, bests, the mastery map and accuracy per topic.
struct ProfileView: View {
    @Environment(ProgressStore.self) private var progress
    @State private var selected: String?
    @State private var zoomed = false
    @State private var confirmReset = false

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                Text("You")
                    .font(.system(size: 36, weight: .black, design: .rounded))
                    .padding(.top, 12)

                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                    tile("🔥", "\(progress.currentStreak)", "Day streak")
                    tile("🏆", "\(progress.data.bestDailyStreak)", "Best streak")
                    tile("⚡️", "\(progress.data.bestBlitz)", "Best blitz")
                    tile("❤️", "\(progress.data.bestSurvival)", "Best survival")
                    tile("🎯", accuracyText, "Accuracy")
                    tile("🔗", "\(progress.data.bestCombo)", "Best combo")
                }

                mapCard
                categoryCard

                Button(role: .destructive) { confirmReset = true } label: {
                    Text("Reset progress").font(.footnote)
                        .frame(maxWidth: .infinity)
                }
                .padding(.top, 8)
                .confirmationDialog("Reset all progress?", isPresented: $confirmReset, titleVisibility: .visible) {
                    Button("Reset everything", role: .destructive) { progress.resetAll() }
                } message: {
                    Text("Streaks, bests and your mastery map will be cleared.")
                }
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 24)
        }
        .scrollIndicators(.hidden)
        .background(CategoryBackground(category: nil))
        .foregroundStyle(.white)
    }

    private var accuracyText: String {
        progress.totalAnswered == 0 ? "–" : "\(progress.totalCorrect * 100 / progress.totalAnswered)%"
    }

    private func tile(_ emoji: String, _ value: String, _ title: String) -> some View {
        HStack(spacing: 10) {
            Text(emoji).font(.title2)
            VStack(alignment: .leading, spacing: 0) {
                Text(value).font(.title3.weight(.heavy)).monospacedDigit()
                Text(title).font(.caption).foregroundStyle(.white.opacity(0.65))
            }
            Spacer(minLength: 0)
        }
        .padding(14)
        .frosted(radius: 18)
    }

    // MARK: Map

    private var mapCard: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text("Mastery map").font(.headline)
                    Text("\(progress.masteredCount) of \(CountryStore.shared.all.count) countries mastered")
                        .font(.caption).foregroundStyle(.white.opacity(0.65))
                }
                Spacer()
                Button {
                    withAnimation(.snappy) { zoomed.toggle() }
                } label: {
                    Image(systemName: zoomed ? "minus.magnifyingglass" : "plus.magnifyingglass")
                        .font(.headline)
                        .frame(width: 36, height: 36)
                        .background(.white.opacity(0.12), in: Circle())
                }
                .accessibilityLabel(zoomed ? "Zoom out" : "Zoom in")
            }

            GeometryReader { geo in
                ScrollView(.horizontal) {
                    MasteryMap(progress: progress, selected: $selected)
                        .frame(width: geo.size.width * zoom)
                }
                .scrollIndicators(.hidden)
            }
            .aspectRatio(MasteryMap.aspect / zoom, contentMode: .fit)
            .background(Color(hex: 0x0B1220).opacity(0.6), in: RoundedRectangle(cornerRadius: 14))
            .clipShape(RoundedRectangle(cornerRadius: 14))

            MapLegend()

            if let id = selected, let country = CountryStore.shared[id] {
                countryDetail(country)
                    .transition(.opacity.combined(with: .move(edge: .bottom)))
            } else {
                Text("Tap a country to see how you're doing")
                    .font(.caption).foregroundStyle(.white.opacity(0.6))
            }
        }
        .padding(16)
        .frosted()
    }

    private var zoom: CGFloat { zoomed ? 2.6 : 1 }

    private func countryDetail(_ c: Country) -> some View {
        let stat = progress.stat(country: c.id)
        return HStack(alignment: .top, spacing: 12) {
            Text(c.flag).font(.system(size: 44))
            VStack(alignment: .leading, spacing: 4) {
                Text(c.name).font(.headline)
                Text("Capital \(c.capital) · \(c.currency) · \(c.populationText) people")
                    .font(.caption).foregroundStyle(.white.opacity(0.7))
                if let stat, stat.seen > 0 {
                    Text("\(stat.correct) of \(stat.seen) right")
                        .font(.caption.weight(.bold))
                        .foregroundStyle(MasteryMap.masteryColor(stat.accuracy))
                } else {
                    Text("Not seen yet").font(.caption.weight(.bold)).foregroundStyle(.white.opacity(0.6))
                }
            }
            Spacer(minLength: 0)
        }
        .padding(12)
        .background(.white.opacity(0.06), in: RoundedRectangle(cornerRadius: 14))
    }

    // MARK: Categories

    private var categoryCard: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("By topic").font(.headline)
            ForEach(Category.allCases) { c in
                let stat = progress.stat(category: c)
                HStack(spacing: 10) {
                    Image(systemName: c.symbol).foregroundStyle(c.accent).frame(width: 22)
                    Text(c.title).font(.subheadline)
                    Spacer()
                    Text(stat.seen == 0 ? "–" : "\(Int(stat.accuracy * 100))%")
                        .font(.subheadline.weight(.bold)).monospacedDigit()
                }
                ProgressView(value: stat.accuracy).tint(c.accent)
            }
        }
        .padding(16)
        .frosted()
    }
}
