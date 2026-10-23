import SwiftUI

enum GameKind: String, CaseIterable, Identifiable {
    case flags, capitals, continents

    var id: String { rawValue }

    var title: String {
        switch self {
        case .flags: return "Flag Match"
        case .capitals: return "Capital Quiz"
        case .continents: return "Where in the World?"
        }
    }

    var emoji: String {
        switch self {
        case .flags: return "🚩"
        case .capitals: return "🏛️"
        case .continents: return "🌍"
        }
    }

    var subtitle: String {
        switch self {
        case .flags: return "Find the right flag"
        case .capitals: return "Pick the capital city"
        case .continents: return "Which continent is it in?"
        }
    }

    var color: Color {
        switch self {
        case .flags: return .red
        case .capitals: return .purple
        case .continents: return .green
        }
    }

    var badge: Badge {
        switch self {
        case .flags: return .flagMaster
        case .capitals: return .capitalChamp
        case .continents: return .globeTrotter
        }
    }
}

enum Difficulty: Int, CaseIterable, Identifiable {
    case easy = 2, medium = 3, hard = 4

    var id: Int { rawValue }
    var choiceCount: Int { rawValue }

    var title: String {
        switch self {
        case .easy: return "Easy"
        case .medium: return "Medium"
        case .hard: return "Hard"
        }
    }

    var emoji: String {
        switch self {
        case .easy: return "🐣"
        case .medium: return "🐥"
        case .hard: return "🦅"
        }
    }
}

struct QuizChoice: Identifiable, Hashable {
    let id: String
    let label: String
    /// Flags are shown as big pictures instead of words.
    let isPicture: Bool
}

struct QuizQuestion: Identifiable {
    let id = UUID()
    let country: Country
    let prompt: String
    let picture: String?
    let choices: [QuizChoice]
    let answerID: String

    var answer: QuizChoice { choices.first { $0.id == answerID }! }
}

enum QuizMaker {
    static let questionsPerRound = 10

    static func makeRound(_ kind: GameKind, difficulty: Difficulty) -> [QuizQuestion] {
        GeoData.countries.shuffled()
            .prefix(questionsPerRound)
            .map { makeQuestion(kind, about: $0, difficulty: difficulty) }
    }

    static func makeQuestion(_ kind: GameKind, about country: Country, difficulty: Difficulty) -> QuizQuestion {
        let wrongCount = difficulty.choiceCount - 1

        switch kind {
        case .flags:
            let others = distractors(for: country, count: wrongCount, sameContinent: difficulty == .hard)
            let choices = ([country] + others).shuffled().map {
                QuizChoice(id: $0.id, label: $0.flag, isPicture: true)
            }
            return QuizQuestion(country: country, prompt: "Which flag belongs to \(country.name)?",
                                picture: nil, choices: choices, answerID: country.id)

        case .capitals:
            let others = distractors(for: country, count: wrongCount, sameContinent: difficulty != .easy)
            let choices = ([country] + others).shuffled().map {
                QuizChoice(id: $0.id, label: $0.capital, isPicture: false)
            }
            return QuizQuestion(country: country, prompt: "What is the capital city of \(country.name)?",
                                picture: country.flag, choices: choices, answerID: country.id)

        case .continents:
            let others = ContinentID.allCases
                .filter { $0 != country.continent && $0 != .antarctica }
                .shuffled()
                .prefix(wrongCount)
            let choices = ([country.continent] + others).shuffled().map {
                QuizChoice(id: $0.rawValue, label: "\($0.info.emoji) \($0.name)", isPicture: false)
            }
            return QuizQuestion(country: country, prompt: "Which continent is \(country.name) in?",
                                picture: country.flag, choices: choices, answerID: country.continent.rawValue)
        }
    }

    /// Other countries to use as wrong answers. Harder levels pick neighbors, which look more alike.
    private static func distractors(for country: Country, count: Int, sameContinent: Bool) -> [Country] {
        let others = GeoData.countries.filter { $0.id != country.id }.shuffled()
        var picked = sameContinent ? Array(others.filter { $0.continent == country.continent }.prefix(count)) : []
        for other in others where picked.count < count && !picked.contains(other) {
            picked.append(other)
        }
        return picked
    }
}

/// Short, kind things for Pip to say. A wrong answer is never a failure, just another try.
enum Cheers {
    static let correct = ["Great job!", "You got it!", "Awesome!", "Super explorer!", "Yes! Well done!", "Fantastic!"]
    static let tryAgain = ["Almost! Try again.", "Good try! Have another go.", "Ooh, close! Try again.", "Not quite. You can do it!"]
}
