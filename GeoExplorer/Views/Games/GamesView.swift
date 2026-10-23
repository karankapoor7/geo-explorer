import SwiftUI

struct GamesView: View {
    @Environment(ProgressStore.self) private var progress
    @State private var difficulty: Difficulty = .easy

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                MascotBubble(message: "Let's play! Pick how tricky you want it, then choose a game.")

                HStack(spacing: 10) {
                    ForEach(Difficulty.allCases) { level in
                        Button {
                            difficulty = level
                            Speaker.shared.speak(level.title)
                        } label: {
                            VStack(spacing: 2) {
                                Text(level.emoji).font(.system(size: 34))
                                Text(level.title).font(.kid(.headline))
                            }
                            .frame(maxWidth: .infinity, minHeight: 80)
                            .foregroundStyle(difficulty == level ? Color.white : Color.primary)
                            .background(difficulty == level ? AnyShapeStyle(Color.orange.gradient) : AnyShapeStyle(Color(.secondarySystemGroupedBackground)),
                                        in: RoundedRectangle(cornerRadius: 20, style: .continuous))
                        }
                        .buttonStyle(SquishButtonStyle())
                        .accessibilityAddTraits(difficulty == level ? .isSelected : [])
                    }
                }

                ForEach(GameKind.allCases) { kind in
                    NavigationLink {
                        QuizGameView(kind: kind, difficulty: difficulty)
                    } label: {
                        HStack(spacing: 16) {
                            Text(kind.emoji).font(.system(size: 56))
                            VStack(alignment: .leading, spacing: 4) {
                                Text(kind.title).font(.kid(.title2)).foregroundStyle(.white)
                                Text(kind.subtitle).font(.kid(.headline, weight: .medium)).foregroundStyle(.white.opacity(0.9))
                                if let best = progress.bestScore(for: kind) {
                                    StarsView(score: best, total: QuizMaker.questionsPerRound, size: 18)
                                }
                            }
                            Spacer(minLength: 0)
                            Image(systemName: "play.circle.fill").font(.system(size: 40)).foregroundStyle(.white)
                        }
                        .padding(20)
                        .background(kind.color.gradient, in: RoundedRectangle(cornerRadius: 28, style: .continuous))
                    }
                    .buttonStyle(SquishButtonStyle())
                }
            }
            .padding()
        }
        .skyBackground()
        .navigationTitle("Games")
    }
}
