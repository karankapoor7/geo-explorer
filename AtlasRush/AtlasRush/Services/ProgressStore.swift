import Foundation
import Observation

struct Stat: Codable, Hashable {
    var seen = 0
    var correct = 0
    var accuracy: Double { seen == 0 ? 0 : Double(correct) / Double(seen) }
}

struct DailyResult: Codable, Hashable {
    var marks: [Bool]
    var categories: [Category]
    var score: Int { marks.filter { $0 }.count }
}

struct ProgressData: Codable {
    var countries: [String: Stat] = [:]
    var categories: [String: Stat] = [:]
    var daily: [String: DailyResult] = [:]   // keyed by day number
    var dailyStreak = 0
    var bestDailyStreak = 0
    var lastDailyDay: Int? = nil
    var bestBlitz = 0
    var bestSurvival = 0
    var bestCombo = 0
}

/// Everything the player has done, saved on the device (UserDefaults). No accounts, no servers.
@Observable
final class ProgressStore {
    private(set) var data: ProgressData
    private let key = "atlasrush.progress.v1"

    init() {
        if let raw = UserDefaults.standard.data(forKey: key),
           let saved = try? JSONDecoder().decode(ProgressData.self, from: raw) {
            data = saved
        } else {
            data = ProgressData()
        }
    }

    private func save() {
        if let raw = try? JSONEncoder().encode(data) {
            UserDefaults.standard.set(raw, forKey: key)
        }
    }

    // MARK: Answers

    func record(_ question: Question, correct: Bool) {
        data.countries[question.countryID, default: Stat()].seen += 1
        data.categories[question.category.rawValue, default: Stat()].seen += 1
        if correct {
            data.countries[question.countryID, default: Stat()].correct += 1
            data.categories[question.category.rawValue, default: Stat()].correct += 1
        }
        save()
    }

    func noteCombo(_ combo: Int) {
        if combo > data.bestCombo {
            data.bestCombo = combo
            save()
        }
    }

    var totalAnswered: Int { data.categories.values.reduce(0) { $0 + $1.seen } }
    var totalCorrect: Int { data.categories.values.reduce(0) { $0 + $1.correct } }

    func stat(country id: String) -> Stat? { data.countries[id] }
    func stat(category: Category) -> Stat { data.categories[category.rawValue] ?? Stat() }

    /// Countries the player gets wrong most, worst first. Needs at least one attempt.
    func weakCountries(limit: Int = 20) -> [String] {
        data.countries
            .filter { $0.value.accuracy < 0.75 }
            .sorted { ($0.value.accuracy, -$0.value.seen) < ($1.value.accuracy, -$1.value.seen) }
            .prefix(limit)
            .map(\.key)
    }

    /// Countries mastered: seen at least twice and right at least 80% of the time.
    var masteredCount: Int {
        data.countries.values.filter { $0.seen >= 2 && $0.accuracy >= 0.8 }.count
    }

    // MARK: Scores

    /// Saves a score and returns true if it is a new best.
    @discardableResult
    func submit(_ mode: GameMode, score: Int) -> Bool {
        switch mode {
        case .blitz:
            guard score > data.bestBlitz else { return false }
            data.bestBlitz = score
        case .survival:
            guard score > data.bestSurvival else { return false }
            data.bestSurvival = score
        default:
            return false
        }
        save()
        return true
    }

    func best(for mode: GameMode) -> Int? {
        switch mode {
        case .blitz: data.bestBlitz
        case .survival: data.bestSurvival
        default: nil
        }
    }

    // MARK: Daily puzzle

    /// Day number since 1 Jan 2026 in the player's time zone. Puzzle #1 was that day.
    static var today: Int {
        let cal = Calendar.current
        let start = cal.date(from: DateComponents(year: 2026, month: 1, day: 1))!
        return cal.dateComponents([.day], from: start, to: cal.startOfDay(for: Date())).day ?? 0
    }

    var todaysResult: DailyResult? { data.daily[String(Self.today)] }

    /// The streak still counts if the last puzzle was played today or yesterday.
    var currentStreak: Int {
        guard let last = data.lastDailyDay, Self.today - last <= 1 else { return 0 }
        return data.dailyStreak
    }

    func completeDaily(_ result: DailyResult) {
        let day = Self.today
        guard data.daily[String(day)] == nil else { return }
        data.daily[String(day)] = result
        if let last = data.lastDailyDay, last == day - 1 {
            data.dailyStreak += 1
        } else {
            data.dailyStreak = 1
        }
        data.lastDailyDay = day
        data.bestDailyStreak = max(data.bestDailyStreak, data.dailyStreak)
        save()
    }

    func shareText(for result: DailyResult) -> String {
        let squares = result.marks.map { $0 ? "🟩" : "🟥" }.joined()
        let icons = result.categories.map(\.emoji).joined()
        return """
        Atlas Rush #\(Self.today + 1) 🌍 \(result.score)/\(result.marks.count)
        \(squares)
        \(icons)
        🔥 \(currentStreak)-day streak
        """
    }

    func resetAll() {
        data = ProgressData()
        save()
    }
}

extension Category {
    /// Used in the shareable daily result.
    var emoji: String {
        switch self {
        case .outline: "🗺️"
        case .flag: "🚩"
        case .plate: "🚗"
        case .wonder: "🏛️"
        case .food: "🍜"
        case .currency: "💰"
        case .capital: "⭐"
        case .city: "🏙️"
        }
    }
}
