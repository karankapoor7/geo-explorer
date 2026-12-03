import Foundation
import Observation

/// One card in the vertical feed.
struct FeedItem: Identifiable, Hashable {
    enum Kind: Hashable {
        case question(Question)
        case summary
    }
    let id: UUID
    let kind: Kind

    var question: Question? {
        if case .question(let q) = kind { return q }
        return nil
    }
}

/// Runs one play session: builds the feed, scores answers, tracks lives and time.
@MainActor
@Observable
final class GameSession {
    let mode: GameMode
    private(set) var items: [FeedItem] = []
    private(set) var answers: [UUID: Int] = [:]
    private(set) var score = 0
    private(set) var combo = 0
    private(set) var bestCombo = 0
    private(set) var lives = GameMode.survivalLives
    private(set) var isOver = false
    private(set) var isNewBest = false
    private(set) var endDate: Date? = nil
    /// Changes on every answer, so views can play haptics.
    private(set) var answerTick = 0
    private(set) var lastCorrect = false

    private let progress: ProgressStore
    private let factory = QuestionFactory()
    private var rng: SeededRandom
    private var recent: [String] = []
    private var weakQueue: [String] = []
    private var timerTask: Task<Void, Never>?

    init(mode: GameMode, progress: ProgressStore) {
        self.mode = mode
        self.progress = progress
        if mode == .daily {
            rng = SeededRandom(seed: UInt64(ProgressStore.today) &* 7919)
        } else {
            rng = SeededRandom(seed: UInt64.random(in: 0...UInt64.max))
        }
        if mode == .daily {
            for category in GameMode.dailyPlan { append(make(category)) }
        } else {
            weakQueue = progress.weakCountries()
            for _ in 0..<5 { appendNext() }
        }
    }

    // MARK: Lifecycle

    func start() {
        guard mode == .blitz, endDate == nil else { return }
        endDate = Date().addingTimeInterval(GameMode.blitzSeconds)
        timerTask = Task { [weak self] in
            try? await Task.sleep(for: .seconds(GameMode.blitzSeconds))
            guard !Task.isCancelled else { return }
            self?.finish()
        }
    }

    func stop() {
        timerTask?.cancel()
    }

    var questionCount: Int { items.filter { $0.question != nil }.count }
    var answeredCount: Int { answers.count }

    func isAnswered(_ item: FeedItem) -> Bool {
        item.question == nil || answers[item.id] != nil
    }

    func chosen(_ question: Question) -> Int? { answers[question.id] }

    /// The next card's id, if there is one.
    func id(after id: UUID) -> UUID? {
        guard let i = items.firstIndex(where: { $0.id == id }), i + 1 < items.count else { return nil }
        return items[i + 1].id
    }

    // MARK: Answering

    func answer(_ question: Question, index: Int) {
        guard answers[question.id] == nil, !isOver else { return }
        answers[question.id] = index
        let correct = index == question.correctIndex
        lastCorrect = correct
        answerTick += 1
        progress.record(question, correct: correct)

        if correct {
            score += 1
            combo += 1
            bestCombo = max(bestCombo, combo)
            progress.noteCombo(combo)
        } else {
            combo = 0
            if mode == .survival {
                lives -= 1
                if lives <= 0 { finish() }
            }
        }

        if mode == .daily && answers.count == questionCount {
            let marks = items.compactMap(\.question).map { answers[$0.id] == $0.correctIndex }
            progress.completeDaily(DailyResult(marks: marks, categories: GameMode.dailyPlan))
            finish()
        }
    }

    /// Keeps a few unanswered cards ready below the current one.
    func prepare(after id: UUID) {
        guard !isOver, mode != .daily, let i = items.firstIndex(where: { $0.id == id }) else { return }
        while items.count - i < 4 { appendNext() }
    }

    func finish() {
        guard !isOver else { return }
        isOver = true
        timerTask?.cancel()
        isNewBest = progress.submit(mode, score: score)
        // Drop unanswered cards after the last answered one, then add the summary.
        if let lastAnswered = items.lastIndex(where: { answers[$0.id] != nil }) {
            items.removeSubrange((lastAnswered + 1)...)
        }
        items.append(FeedItem(id: UUID(), kind: .summary))
    }

    // MARK: Building the feed

    private func append(_ q: Question) {
        items.append(FeedItem(id: q.id, kind: .question(q)))
        recent.append(q.countryID)
        if recent.count > 25 { recent.removeFirst() }
    }

    private func appendNext() {
        switch mode {
        case .category(let c):
            append(fresh { make(c) })
        case .weakSpots:
            if weakQueue.isEmpty { weakQueue = progress.weakCountries() }
            if let focus = weakQueue.first {
                weakQueue.removeFirst()
                weakQueue.append(focus)
                let cats = factory.categories(for: focus)
                let category = cats.randomElement(using: &rng) ?? .flag
                append(factory.make(category, focus: focus, using: &rng))
            } else {
                append(fresh { make(randomCategory()) })
            }
        default:
            // Mixed feed. Now and then, slip in a country the player tends to miss.
            if mode == .endless, !weakQueue.isEmpty, Int.random(in: 0..<4, using: &rng) == 0 {
                let focus = weakQueue.randomElement(using: &rng)!
                let category = factory.categories(for: focus).randomElement(using: &rng) ?? .flag
                append(factory.make(category, focus: focus, using: &rng))
            } else {
                append(fresh { make(randomCategory()) })
            }
        }
    }

    private func make(_ category: Category) -> Question {
        factory.make(category, using: &rng)
    }

    /// Tries a few times to avoid repeating a recent country.
    private func fresh(_ build: () -> Question) -> Question {
        var q = build()
        for _ in 0..<6 where recent.contains(q.countryID) { q = build() }
        return q
    }

    private func randomCategory() -> Category {
        // Weighted so the core modes show up most.
        let weights: [(Category, Int)] = [(.outline, 5), (.flag, 5), (.plate, 3), (.wonder, 3),
                                          (.capital, 3), (.food, 2), (.currency, 2), (.city, 2)]
        let total = weights.reduce(0) { $0 + $1.1 }
        var roll = Int.random(in: 0..<total, using: &rng)
        for (c, w) in weights {
            if roll < w { return c }
            roll -= w
        }
        return .flag
    }
}
