import SwiftUI

/// One full-screen question in the feed: prompt, picture, four answers, then a fun fact.
struct QuestionCard: View {
    let question: Question
    let session: GameSession
    var onAnswer: () -> Void = {}

    private var chosen: Int? { session.chosen(question) }
    private var answered: Bool { chosen != nil }
    private var accent: Color { question.category.accent }

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            HStack {
                CategoryChip(category: question.category)
                Spacer()
            }
            Text(question.prompt)
                .font(.system(.title, design: .rounded).weight(.bold))
                .foregroundStyle(.white)

            visual
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .animation(.spring(response: 0.45, dampingFraction: 0.85), value: answered)

            if answered {
                FactPanel(question: question, correct: chosen == question.correctIndex)
                    .transition(.move(edge: .bottom).combined(with: .opacity))
            }

            options

            SwipeHint(visible: answered && !session.mode.autoAdvance,
                      text: session.isOver && session.mode == .daily ? "Swipe up for your results" : "Swipe up")
        }
        .padding(.horizontal, 20)
        .padding(.top, 8)
        .padding(.bottom, 12)
        .animation(.spring(response: 0.4, dampingFraction: 0.85), value: answered)
    }

    // MARK: Picture

    @ViewBuilder private var visual: some View {
        switch question.visual {
        case .outline(let id):
            OutlineVisual(countryID: id, accent: accent)
        case .bigEmoji(let emoji):
            Text(emoji)
                .font(.system(size: 180))
                .minimumScaleFactor(0.3)
                .shadow(color: .black.opacity(0.35), radius: 20, y: 10)
        case .plate(let plate):
            PlateView(plate: plate)
                .padding(.horizontal, 4)
                .frame(maxHeight: 200)
                .rotation3DEffect(.degrees(answered ? 0 : 8), axis: (x: 1, y: 0, z: 0))
        case .clue(let emoji, let title, let subtitle):
            VStack(spacing: 14) {
                Text(emoji)
                    .font(.system(size: 92))
                    .minimumScaleFactor(0.4)
                    .frame(width: 150, height: 150)
                    .background(Circle().fill(accent.opacity(0.18)))
                    .overlay(Circle().strokeBorder(accent.opacity(0.4), lineWidth: 1))
                    .shadow(color: accent.opacity(0.5), radius: 30)
                Text(title)
                    .font(.system(size: 34, weight: .heavy, design: .rounded))
                    .multilineTextAlignment(.center)
                    .lineLimit(2).minimumScaleFactor(0.5)
                    .foregroundStyle(.white)
                if let subtitle {
                    Text(subtitle)
                        .font(.system(.title3, design: .rounded))
                        .multilineTextAlignment(.center)
                        .foregroundStyle(.white.opacity(0.75))
                        .lineLimit(3).minimumScaleFactor(0.7)
                }
            }
            .padding(.horizontal, 8)
        }
    }

    // MARK: Answers

    @ViewBuilder private var options: some View {
        let isGrid = question.options.contains { $0.emoji != nil }
        if isGrid {
            LazyVGrid(columns: [GridItem(.flexible(), spacing: 10), GridItem(.flexible(), spacing: 10)], spacing: 10) {
                ForEach(Array(question.options.enumerated()), id: \.offset) { i, option in
                    button(i, option)
                }
            }
        } else {
            VStack(spacing: 10) {
                ForEach(Array(question.options.enumerated()), id: \.offset) { i, option in
                    button(i, option)
                }
            }
        }
    }

    private func button(_ i: Int, _ option: AnswerOption) -> some View {
        OptionButton(option: option, look: look(for: i), accent: accent) {
            guard !answered else { return }
            withAnimation(.spring(response: 0.35, dampingFraction: 0.7)) {
                session.answer(question, index: i)
            }
            onAnswer()
        }
        .disabled(answered || session.isOver)
    }

    private func look(for i: Int) -> OptionButton.Look {
        guard let chosen else { return .idle }
        if i == question.correctIndex { return .correct }
        if i == chosen { return .wrong }
        return .faded
    }
}

struct FactPanel: View {
    let question: Question
    let correct: Bool

    var body: some View {
        HStack(alignment: .top, spacing: 12) {
            Text(correct ? "✅" : "💡").font(.title2)
            VStack(alignment: .leading, spacing: 4) {
                Text(correct ? "Nice! \(question.correct.label)" : "It's \(question.correct.label)")
                    .font(.headline)
                Text(question.fact)
                    .font(.subheadline)
                    .foregroundStyle(.white.opacity(0.85))
                    .fixedSize(horizontal: false, vertical: true)
            }
            Spacer(minLength: 0)
        }
        .foregroundStyle(.white)
        .padding(14)
        .frosted(radius: 18)
    }
}

struct SwipeHint: View {
    let visible: Bool
    var text = "Swipe up"
    @State private var bounce = false

    var body: some View {
        HStack(spacing: 6) {
            Image(systemName: "chevron.up")
                .offset(y: bounce ? -4 : 2)
            Text(text)
        }
        .font(.footnote.weight(.semibold))
        .foregroundStyle(.white.opacity(0.75))
        .frame(maxWidth: .infinity)
        .frame(height: 18)
        .opacity(visible ? 1 : 0)
        .onAppear {
            withAnimation(.easeInOut(duration: 0.7).repeatForever(autoreverses: true)) { bounce = true }
        }
    }
}
