import Foundation

/// What the top half of a question card shows.
enum Visual: Hashable {
    case outline(countryID: String)
    case bigEmoji(String)
    case plate(Plate)
    case clue(emoji: String, title: String, subtitle: String?)
}

struct AnswerOption: Hashable, Identifiable {
    let id: String
    let label: String
    /// When set, the option is shown as a big emoji (used for "find the flag").
    var emoji: String? = nil
}

struct Question: Identifiable, Hashable {
    let id = UUID()
    let category: Category
    let prompt: String
    let visual: Visual
    let options: [AnswerOption]
    let correctIndex: Int
    /// Shown after answering.
    let fact: String
    /// The country this question tests, for mastery tracking.
    let countryID: String

    var correct: AnswerOption { options[correctIndex] }
}

/// Deterministic random numbers, so everyone gets the same daily puzzle.
struct SeededRandom: RandomNumberGenerator {
    private var state: UInt64
    init(seed: UInt64) { state = seed &+ 0x9E3779B97F4A7C15 }
    mutating func next() -> UInt64 {
        state &+= 0x9E3779B97F4A7C15
        var z = state
        z = (z ^ (z >> 30)) &* 0xBF58476D1CE4E5B9
        z = (z ^ (z >> 27)) &* 0x94D049BB133111EB
        return z ^ (z >> 31)
    }
}
