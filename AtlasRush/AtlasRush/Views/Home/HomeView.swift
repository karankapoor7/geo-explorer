import SwiftUI

struct HomeView: View {
    @Environment(ProgressStore.self) private var progress
    @State private var playing: GameMode?

    private let columns = [GridItem(.flexible(), spacing: 12), GridItem(.flexible(), spacing: 12)]

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                header
                dailyCard
                feedCard
                HStack(spacing: 12) {
                    speedCard(.blitz, subtitle: "60 seconds. Go.", colors: [Color(hex: 0xF59E0B), Color(hex: 0xDC2626)],
                              best: progress.data.bestBlitz)
                    speedCard(.survival, subtitle: "3 lives", colors: [Color(hex: 0xEC4899), Color(hex: 0x7C3AED)],
                              best: progress.data.bestSurvival)
                }
                weakCard
                Text("Pick a topic")
                    .font(.title3.weight(.bold))
                    .padding(.top, 6)
                LazyVGrid(columns: columns, spacing: 12) {
                    ForEach(Category.allCases) { c in
                        categoryTile(c)
                    }
                }
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 24)
        }
        .scrollIndicators(.hidden)
        .background(CategoryBackground(category: nil))
        .foregroundStyle(.white)
        .fullScreenCover(item: $playing) { mode in
            FeedView(mode: mode, progress: progress)
                .environment(progress)
        }
    }

    // MARK: Sections

    private var header: some View {
        HStack(alignment: .firstTextBaseline) {
            VStack(alignment: .leading, spacing: 2) {
                Text("Atlas Rush")
                    .font(.system(size: 36, weight: .black, design: .rounded))
                Text("How well do you know the world?")
                    .font(.subheadline).foregroundStyle(.white.opacity(0.65))
            }
            Spacer()
            HStack(spacing: 4) {
                Text("🔥")
                Text("\(progress.currentStreak)").font(.headline).monospacedDigit()
            }
            .padding(.horizontal, 12).padding(.vertical, 8)
            .frosted(radius: 20)
            .accessibilityLabel("Daily streak \(progress.currentStreak) days")
        }
        .padding(.top, 12)
    }

    @ViewBuilder private var dailyCard: some View {
        if let done = progress.todaysResult {
            dailyContent(done)
        } else {
            Button { playing = .daily } label: { dailyContent(nil) }
                .buttonStyle(PressableStyle())
        }
    }

    private func dailyContent(_ done: DailyResult?) -> some View {
            VStack(alignment: .leading, spacing: 12) {
                HStack {
                    Label("Daily Puzzle #\(ProgressStore.today + 1)", systemImage: "calendar")
                        .font(.headline)
                    Spacer()
                    if done != nil {
                        Label("Done", systemImage: "checkmark.seal.fill").font(.subheadline.weight(.bold))
                    }
                }
                if let done {
                    Text("\(done.score)/\(done.marks.count) today")
                        .font(.system(size: 30, weight: .heavy, design: .rounded))
                    DailyGrid(result: done)
                    ShareLink(item: progress.shareText(for: done)) {
                        Label("Share", systemImage: "square.and.arrow.up")
                            .font(.subheadline.weight(.bold))
                            .padding(.horizontal, 14).padding(.vertical, 8)
                            .background(.white, in: Capsule())
                            .foregroundStyle(.black)
                    }
                } else {
                    Text("10 cards. Same for everyone.")
                        .font(.system(size: 26, weight: .heavy, design: .rounded))
                    Text("Outlines, flags, plates, wonders and more. Keep your streak alive.")
                        .font(.subheadline).foregroundStyle(.white.opacity(0.8))
                    Label("Play today's puzzle", systemImage: "play.fill")
                        .font(.subheadline.weight(.bold))
                        .padding(.horizontal, 14).padding(.vertical, 8)
                        .background(.white, in: Capsule())
                        .foregroundStyle(.black)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(18)
            .background(
                LinearGradient(colors: [Color(hex: 0x6366F1), Color(hex: 0x0EA5E9)],
                               startPoint: .topLeading, endPoint: .bottomTrailing),
                in: RoundedRectangle(cornerRadius: 26, style: .continuous))
            .overlay(alignment: .topTrailing) {
                Text("🌍").font(.system(size: 90)).opacity(0.25).offset(x: 10, y: -10)
                    .allowsHitTesting(false)
            }
            .clipShape(RoundedRectangle(cornerRadius: 26, style: .continuous))
    }

    private var feedCard: some View {
        Button { playing = .endless } label: {
            HStack(spacing: 14) {
                Image(systemName: "rectangle.stack.fill")
                    .font(.title2)
                    .frame(width: 52, height: 52)
                    .background(.white.opacity(0.15), in: RoundedRectangle(cornerRadius: 14))
                VStack(alignment: .leading, spacing: 2) {
                    Text("For You feed").font(.headline)
                    Text("Endless mix. Swipe up for the next card.")
                        .font(.subheadline).foregroundStyle(.white.opacity(0.7))
                }
                Spacer()
                Image(systemName: "chevron.right").foregroundStyle(.white.opacity(0.5))
            }
            .padding(16)
            .frosted()
        }
        .buttonStyle(PressableStyle())
    }

    private func speedCard(_ mode: GameMode, subtitle: String, colors: [Color], best: Int) -> some View {
        Button { playing = mode } label: {
            VStack(alignment: .leading, spacing: 8) {
                Image(systemName: mode.symbol).font(.title2.weight(.bold))
                Text(mode.title).font(.headline)
                Text(subtitle).font(.caption).foregroundStyle(.white.opacity(0.8))
                Text(best > 0 ? "Best \(best)" : "No score yet")
                    .font(.caption.weight(.bold))
                    .padding(.horizontal, 8).padding(.vertical, 4)
                    .background(.black.opacity(0.2), in: Capsule())
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(16)
            .background(LinearGradient(colors: colors, startPoint: .topLeading, endPoint: .bottomTrailing),
                        in: RoundedRectangle(cornerRadius: 22, style: .continuous))
        }
        .buttonStyle(PressableStyle())
    }

    private var weakCard: some View {
        let weak = progress.weakCountries()
        let flags = weak.prefix(4).compactMap { CountryStore.shared[$0]?.flag }.joined(separator: " ")
        let detail = weak.isEmpty ? "Play a few rounds and your misses show up here"
                                  : "\(weak.count) to practise  \(flags)"
        return Button { playing = .weakSpots } label: {
            HStack(spacing: 14) {
                Image(systemName: "target")
                    .font(.title2)
                    .frame(width: 52, height: 52)
                    .background(Color(hex: 0xF87171).opacity(0.25), in: RoundedRectangle(cornerRadius: 14))
                VStack(alignment: .leading, spacing: 2) {
                    Text("Weak spots").font(.headline)
                    Text(detail)
                        .font(.subheadline).foregroundStyle(.white.opacity(0.7))
                }
                Spacer()
                Image(systemName: "chevron.right").foregroundStyle(.white.opacity(0.5))
            }
            .padding(16)
            .frosted()
            .opacity(weak.isEmpty ? 0.6 : 1)
        }
        .buttonStyle(PressableStyle())
        .disabled(weak.isEmpty)
    }

    private func categoryTile(_ c: Category) -> some View {
        let stat = progress.stat(category: c)
        return Button { playing = .category(c) } label: {
            VStack(alignment: .leading, spacing: 8) {
                Image(systemName: c.symbol)
                    .font(.title3.weight(.bold))
                    .foregroundStyle(c.accent)
                Text(c.title).font(.headline)
                Text(c.subtitle)
                    .font(.caption).foregroundStyle(.white.opacity(0.7))
                    .lineLimit(2, reservesSpace: true)
                if stat.seen > 0 {
                    ProgressView(value: stat.accuracy)
                        .tint(c.accent)
                        .accessibilityLabel("Accuracy \(Int(stat.accuracy * 100)) percent")
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(14)
            .background(LinearGradient(colors: c.colors.map { $0.opacity(0.75) },
                                       startPoint: .topLeading, endPoint: .bottomTrailing),
                        in: RoundedRectangle(cornerRadius: 20, style: .continuous))
            .overlay(RoundedRectangle(cornerRadius: 20, style: .continuous)
                .strokeBorder(.white.opacity(0.12), lineWidth: 1))
        }
        .buttonStyle(PressableStyle())
    }
}
