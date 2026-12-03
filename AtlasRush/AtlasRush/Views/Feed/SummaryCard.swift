import SwiftUI

/// The last card of a finished round: score, bests, and (for the daily) a shareable result.
struct SummaryCard: View {
    let session: GameSession
    let progress: ProgressStore
    var onPlayAgain: () -> Void
    var onDone: () -> Void

    private var total: Int { session.answeredCount }

    var body: some View {
        VStack(spacing: 22) {
            Spacer()
            Image(systemName: session.mode.symbol)
                .font(.system(size: 44, weight: .bold))
                .foregroundStyle(.white.opacity(0.9))
                .frame(width: 92, height: 92)
                .background(Circle().fill(.white.opacity(0.12)))

            Text(headline)
                .font(.system(.largeTitle, design: .rounded).weight(.heavy))
                .multilineTextAlignment(.center)

            Text(scoreLine)
                .font(.system(size: 64, weight: .black, design: .rounded))
                .contentTransition(.numericText())

            if session.isNewBest {
                Label("New personal best", systemImage: "trophy.fill")
                    .font(.headline)
                    .padding(.horizontal, 14).padding(.vertical, 8)
                    .background(Capsule().fill(Color(hex: 0xF59E0B)))
            } else if let best = progress.best(for: session.mode) {
                Text("Best: \(best)").font(.headline).foregroundStyle(.white.opacity(0.7))
            }

            HStack(spacing: 12) {
                stat("Answered", "\(total)")
                stat("Best combo", "\(session.bestCombo)")
                if session.mode == .daily { stat("Streak", "🔥 \(progress.currentStreak)") }
            }

            if session.mode == .daily, let result = progress.todaysResult {
                DailyGrid(result: result)
                ShareLink(item: progress.shareText(for: result)) {
                    Label("Share result", systemImage: "square.and.arrow.up")
                        .font(.headline)
                        .frame(maxWidth: .infinity, minHeight: 54)
                        .background(.white, in: RoundedRectangle(cornerRadius: 16))
                        .foregroundStyle(.black)
                }
                Text("A new puzzle drops at midnight")
                    .font(.footnote).foregroundStyle(.white.opacity(0.6))
            }

            Spacer()

            VStack(spacing: 10) {
                if session.mode != .daily {
                    Button(action: onPlayAgain) {
                        Label("Play again", systemImage: "arrow.counterclockwise")
                            .font(.headline)
                            .frame(maxWidth: .infinity, minHeight: 54)
                            .background(.white, in: RoundedRectangle(cornerRadius: 16))
                            .foregroundStyle(.black)
                    }
                }
                Button(action: onDone) {
                    Text("Done")
                        .font(.headline)
                        .frame(maxWidth: .infinity, minHeight: 54)
                        .frosted(radius: 16)
                }
            }
        }
        .foregroundStyle(.white)
        .padding(24)
    }

    private var headline: String {
        switch session.mode {
        case .daily: "Daily done!"
        case .blitz: "Time's up!"
        case .survival: "Out of lives"
        default: "Round over"
        }
    }

    private var scoreLine: String {
        switch session.mode {
        case .daily: "\(session.score)/\(GameMode.dailyCount)"
        default: "\(session.score)"
        }
    }

    private func stat(_ title: String, _ value: String) -> some View {
        VStack(spacing: 4) {
            Text(value).font(.title3.weight(.bold))
            Text(title).font(.caption).foregroundStyle(.white.opacity(0.65))
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 12)
        .frosted(radius: 16)
    }
}

/// Coloured squares for each daily answer, with the category icon underneath.
struct DailyGrid: View {
    let result: DailyResult

    var body: some View {
        HStack(spacing: 6) {
            ForEach(Array(result.marks.enumerated()), id: \.offset) { i, ok in
                VStack(spacing: 4) {
                    RoundedRectangle(cornerRadius: 6)
                        .fill(ok ? Color(hex: 0x10B981) : Color(hex: 0xEF4444))
                        .frame(height: 26)
                    if i < result.categories.count {
                        Text(result.categories[i].emoji).font(.caption2)
                    }
                }
            }
        }
    }
}
