import SwiftUI

/// Ten questions. A wrong pick just fades out so the child can try again, and a hint removes one wrong answer.
struct QuizGameView: View {
    let kind: GameKind
    let difficulty: Difficulty

    @Environment(ProgressStore.self) private var progress
    @State private var questions: [QuizQuestion]
    @State private var index = 0
    @State private var ruledOut: Set<String> = []
    @State private var firstTryCorrect = 0
    @State private var answeredRight = false
    @State private var pipMessage = ""
    @State private var shakeID: String?
    @State private var finished = false

    init(kind: GameKind, difficulty: Difficulty) {
        self.kind = kind
        self.difficulty = difficulty
        _questions = State(initialValue: QuizMaker.makeRound(kind, difficulty: difficulty))
    }

    private var question: QuizQuestion { questions[index] }

    var body: some View {
        Group {
            if finished {
                results
            } else {
                playing
            }
        }
        .skyBackground()
        .navigationTitle(kind.title)
        .navigationBarTitleDisplayMode(.inline)
        .onAppear { ask() }
    }

    // MARK: Playing

    private var playing: some View {
        ScrollView {
            VStack(spacing: 20) {
                ProgressView(value: Double(index), total: Double(questions.count))
                    .tint(kind.color)
                    .scaleEffect(y: 2)
                    .accessibilityLabel("Question \(index + 1) of \(questions.count)")

                VStack(spacing: 10) {
                    if let picture = question.picture {
                        Text(picture).font(.system(size: 110))
                    }
                    Button {
                        Speaker.shared.speak(question.prompt)
                    } label: {
                        HStack {
                            Text(question.prompt)
                                .font(.kid(.title2))
                                .multilineTextAlignment(.center)
                            Image(systemName: "speaker.wave.2.fill")
                        }
                        .foregroundStyle(.primary)
                    }
                    .buttonStyle(SquishButtonStyle())
                }
                .frame(maxWidth: .infinity)
                .kidCard(kind.color)

                choicesGrid

                if !pipMessage.isEmpty {
                    MascotBubble(message: pipMessage, speaksOnAppear: false)
                }

                if answeredRight {
                    Button(index + 1 < questions.count ? "Next ▶︎" : "See my stars ⭐") { next() }
                        .buttonStyle(KidButtonStyle(color: .green))
                } else if canHint {
                    Button {
                        hint()
                    } label: {
                        Label("Hint", systemImage: "lightbulb.fill")
                    }
                    .buttonStyle(KidButtonStyle(color: .orange))
                }
            }
            .padding()
        }
    }

    private var choicesGrid: some View {
        let isPicture = question.choices.first?.isPicture ?? false
        let columns = Array(repeating: GridItem(.flexible(), spacing: 14), count: isPicture ? 2 : 1)
        return LazyVGrid(columns: columns, spacing: 14) {
            ForEach(question.choices) { choice in
                choiceButton(choice)
            }
        }
    }

    private func choiceButton(_ choice: QuizChoice) -> some View {
        let isAnswer = choice.id == question.answerID
        let isOut = ruledOut.contains(choice.id)
        let color: Color = answeredRight && isAnswer ? .green : kind.color

        return Button {
            pick(choice)
        } label: {
            Text(choice.label)
                .font(choice.isPicture ? .system(size: 70) : .kid(.title2))
                .frame(maxWidth: .infinity, minHeight: choice.isPicture ? 110 : 70)
                .foregroundStyle(.white)
                .background(color.gradient, in: RoundedRectangle(cornerRadius: 22, style: .continuous))
                .overlay {
                    if answeredRight && isAnswer {
                        RoundedRectangle(cornerRadius: 22, style: .continuous).strokeBorder(.yellow, lineWidth: 5)
                    }
                }
        }
        .buttonStyle(SquishButtonStyle())
        .disabled(isOut || answeredRight)
        .opacity(isOut ? 0.25 : 1)
        .modifier(Shake(animatableData: shakeID == choice.id ? 1 : 0))
        .accessibilityLabel(choice.isPicture ? (GeoData.country(id: choice.id)?.name ?? "Flag") + " flag" : choice.label)
    }

    private var canHint: Bool {
        question.choices.count - ruledOut.count > 2
    }

    // MARK: Results

    private var results: some View {
        VStack(spacing: 24) {
            Spacer()
            Text(firstTryCorrect == questions.count ? "🏆" : "🎉").font(.system(size: 110))
            Text("You got \(firstTryCorrect) out of \(questions.count) on the first try!")
                .font(.kid(.title))
                .multilineTextAlignment(.center)
            StarsView(score: firstTryCorrect, total: questions.count, size: 50)
            MascotBubble(message: resultMessage)
            Button("Play again 🔄") { restart() }
                .buttonStyle(KidButtonStyle(color: kind.color))
            Spacer()
        }
        .padding()
    }

    private var resultMessage: String {
        switch firstTryCorrect {
        case questions.count: return "Wow, a perfect score! You're a geography star!"
        case 7...: return "Amazing work! You really know your world."
        case 4...: return "Great playing! Every game makes you smarter."
        default: return "Nice try! Explore some country cards and come back to play again."
        }
    }

    // MARK: Actions

    private func ask() {
        pipMessage = ""
        if progress.narrationOn {
            Speaker.shared.speak(question.prompt)
        }
    }

    private func pick(_ choice: QuizChoice) {
        if choice.id == question.answerID {
            if ruledOut.isEmpty { firstTryCorrect += 1 }
            withAnimation(.spring) { answeredRight = true }
            let cheer = Cheers.correct.randomElement()!
            pipMessage = celebration(cheer)
            Speaker.shared.speak(pipMessage)
        } else {
            withAnimation { _ = ruledOut.insert(choice.id) }
            withAnimation(.default) { shakeID = choice.id }
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) { shakeID = nil }
            pipMessage = Cheers.tryAgain.randomElement()!
            Speaker.shared.speak(pipMessage)
        }
    }

    private func celebration(_ cheer: String) -> String {
        let country = question.country
        switch kind {
        case .flags: return "\(cheer) That's the flag of \(country.name)."
        case .capitals: return "\(cheer) \(country.capital) is the capital of \(country.name)."
        case .continents: return "\(cheer) \(country.name) is in \(country.continent.name)."
        }
    }

    private func hint() {
        let wrong = question.choices.filter { $0.id != question.answerID && !ruledOut.contains($0.id) }
        guard let remove = wrong.randomElement() else { return }
        withAnimation { _ = ruledOut.insert(remove.id) }
        // Using a hint means it no longer counts as a first-try answer.
        pipMessage = "Here's a hint! I took away one answer."
        Speaker.shared.speak(pipMessage)
    }

    private func next() {
        if index + 1 < questions.count {
            index += 1
            ruledOut = []
            answeredRight = false
            ask()
        } else {
            progress.recordGame(kind, score: firstTryCorrect, outOf: questions.count)
            withAnimation { finished = true }
        }
    }

    private func restart() {
        questions = QuizMaker.makeRound(kind, difficulty: difficulty)
        index = 0
        ruledOut = []
        firstTryCorrect = 0
        answeredRight = false
        finished = false
        ask()
    }
}

/// A gentle side-to-side wiggle for a wrong answer.
private struct Shake: GeometryEffect {
    var animatableData: CGFloat

    func effectValue(size: CGSize) -> ProjectionTransform {
        ProjectionTransform(CGAffineTransform(translationX: 10 * sin(animatableData * .pi * 4), y: 0))
    }
}
