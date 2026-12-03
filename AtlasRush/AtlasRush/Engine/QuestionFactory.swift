import Foundation

/// Builds multiple-choice questions. Wrong answers are picked from nearby countries
/// (same subregion, then same continent) so they are plausible, not giveaways.
struct QuestionFactory {
    let store = CountryStore.shared

    /// A random question of the given category. `focus` asks for a question about that country if possible.
    func make<R: RandomNumberGenerator>(_ category: Category, focus: String? = nil, using rng: inout R) -> Question {
        switch category {
        case .outline: return outline(focus: focus, &rng)
        case .flag: return Bool.random(using: &rng) ? flag(focus: focus, &rng) : findFlag(focus: focus, &rng)
        case .plate: return plate(focus: focus, &rng)
        case .wonder: return clue(.wonder, TriviaData.wonders, prompt: "Which country is this in?", focus: focus, &rng)
        case .food: return clue(.food, TriviaData.foods, prompt: "Where is this dish from?", focus: focus, &rng)
        case .currency: return currency(focus: focus, &rng)
        case .capital: return capital(focus: focus, &rng)
        case .city: return city(&rng)
        }
    }

    /// Categories that have a question about this country.
    func categories(for countryID: String) -> [Category] {
        var list: [Category] = [.flag, .capital]
        if store[countryID]?.outlineQuiz == true { list.append(.outline) }
        if PlateData.all.contains(where: { $0.countryID == countryID }) { list.append(.plate) }
        if TriviaData.wonders.contains(where: { $0.countryID == countryID }) { list.append(.wonder) }
        if TriviaData.foods.contains(where: { $0.countryID == countryID }) { list.append(.food) }
        if store.uniqueCurrencyCountries.contains(where: { $0.id == countryID }) { list.append(.currency) }
        return list
    }

    // MARK: - Builders

    private func outline<R: RandomNumberGenerator>(focus: String?, _ rng: inout R) -> Question {
        let pool = store.all.filter(\.outlineQuiz)
        let answer = pick(pool, focus: focus, &rng)
        let options = countryOptions(answer: answer, pool: pool, &rng)
        return Question(category: .outline, prompt: "Name this country",
                        visual: .outline(countryID: answer.id),
                        options: options.map { AnswerOption(id: $0.id, label: $0.name) },
                        correctIndex: options.firstIndex(of: answer)!,
                        fact: answer.fact, countryID: answer.id)
    }

    private func flag<R: RandomNumberGenerator>(focus: String?, _ rng: inout R) -> Question {
        let answer = pick(store.all, focus: focus, &rng)
        let options = countryOptions(answer: answer, pool: store.all, &rng)
        return Question(category: .flag, prompt: "Whose flag is this?",
                        visual: .bigEmoji(answer.flag),
                        options: options.map { AnswerOption(id: $0.id, label: $0.name) },
                        correctIndex: options.firstIndex(of: answer)!,
                        fact: answer.fact, countryID: answer.id)
    }

    private func findFlag<R: RandomNumberGenerator>(focus: String?, _ rng: inout R) -> Question {
        let answer = pick(store.all, focus: focus, &rng)
        let options = countryOptions(answer: answer, pool: store.all, &rng)
        return Question(category: .flag, prompt: "Find the flag",
                        visual: .clue(emoji: "🏳️", title: answer.name, subtitle: answer.continent),
                        options: options.map { AnswerOption(id: $0.id, label: $0.name, emoji: $0.flag) },
                        correctIndex: options.firstIndex(of: answer)!,
                        fact: answer.fact, countryID: answer.id)
    }

    private func capital<R: RandomNumberGenerator>(focus: String?, _ rng: inout R) -> Question {
        let answer = pick(store.all, focus: focus, &rng)
        var options = countryOptions(answer: answer, pool: store.all, &rng)
        // Avoid two options with the same capital name (e.g. city-states).
        options = uniqued(options, by: \.capital, keeping: answer)
        return Question(category: .capital, prompt: "What's the capital?",
                        visual: .clue(emoji: answer.flag, title: answer.name, subtitle: answer.continent),
                        options: options.map { AnswerOption(id: $0.id, label: $0.capital) },
                        correctIndex: options.firstIndex(of: answer)!,
                        fact: "\(answer.capital) is the capital of \(answer.name). \(answer.fact)",
                        countryID: answer.id)
    }

    private func currency<R: RandomNumberGenerator>(focus: String?, _ rng: inout R) -> Question {
        let pool = store.uniqueCurrencyCountries
        let answer = pick(pool, focus: focus, &rng)
        let options = countryOptions(answer: answer, pool: pool, &rng)
        return Question(category: .currency, prompt: "Who pays with this?",
                        visual: .clue(emoji: "💱", title: answer.currency, subtitle: nil),
                        options: options.map { AnswerOption(id: $0.id, label: $0.name) },
                        correctIndex: options.firstIndex(of: answer)!,
                        fact: "The \(answer.currency) is the currency of \(answer.name). \(answer.fact)",
                        countryID: answer.id)
    }

    private func plate<R: RandomNumberGenerator>(focus: String?, _ rng: inout R) -> Question {
        let plates = PlateData.all
        var answerPlate = plates.randomElement(using: &rng)!
        if let focused = plates.first(where: { $0.countryID == focus }) { answerPlate = focused }
        let pool = plates.compactMap { store[$0.countryID] }
        let answer = store[answerPlate.countryID]!
        let options = countryOptions(answer: answer, pool: pool, &rng)
        return Question(category: .plate, prompt: "Where is this plate from?",
                        visual: .plate(answerPlate),
                        options: options.map { AnswerOption(id: $0.id, label: $0.name) },
                        correctIndex: options.firstIndex(of: answer)!,
                        fact: answerPlate.fact, countryID: answer.id)
    }

    private func clue<R: RandomNumberGenerator>(_ category: Category, _ items: [ClueItem], prompt: String,
                                                 focus: String?, _ rng: inout R) -> Question {
        var item = items.randomElement(using: &rng)!
        if let focused = items.filter({ $0.countryID == focus }).randomElement(using: &rng) { item = focused }
        let answer = store[item.countryID]!
        // Mix countries that also have items with nearby ones, so distractors are believable.
        let options = countryOptions(answer: answer, pool: store.all, &rng)
        return Question(category: category, prompt: prompt,
                        visual: .clue(emoji: item.emoji, title: item.name, subtitle: item.clue),
                        options: options.map { AnswerOption(id: $0.id, label: $0.name) },
                        correctIndex: options.firstIndex(of: answer)!,
                        fact: item.fact, countryID: answer.id)
    }

    private func city<R: RandomNumberGenerator>(_ rng: inout R) -> Question {
        let items = TriviaData.cities
        let item = items.randomElement(using: &rng)!
        var others = items.filter { $0.name != item.name }.shuffled(using: &rng)
        // Prefer a city from the same country as one of the wrong answers, it makes it harder.
        if let same = others.firstIndex(where: { $0.countryID == item.countryID }) {
            others.swapAt(0, same)
        }
        var names = [item.name] + others.prefix(3).map(\.name)
        names.shuffle(using: &rng)
        return Question(category: .city, prompt: "Which city is this?",
                        visual: .clue(emoji: item.emoji, title: "Skyline clue", subtitle: item.clue),
                        options: names.map { AnswerOption(id: $0, label: $0) },
                        correctIndex: names.firstIndex(of: item.name)!,
                        fact: item.fact, countryID: item.countryID)
    }

    // MARK: - Helpers

    private func pick<R: RandomNumberGenerator>(_ pool: [Country], focus: String?, _ rng: inout R) -> Country {
        if let focus, let c = pool.first(where: { $0.id == focus }) { return c }
        return pool.randomElement(using: &rng)!
    }

    /// The answer plus three plausible wrong answers, shuffled.
    private func countryOptions<R: RandomNumberGenerator>(answer: Country, pool: [Country], _ rng: inout R) -> [Country] {
        let others = pool.filter { $0.id != answer.id }
        let near = others.filter { $0.subregion == answer.subregion }.shuffled(using: &rng)
        let sameContinent = others.filter { $0.continent == answer.continent && $0.subregion != answer.subregion }
            .shuffled(using: &rng)
        let rest = others.filter { $0.continent != answer.continent }.shuffled(using: &rng)
        // Two from close by, then fill from wider areas, with a little randomness for variety.
        var chosen: [Country] = []
        let candidates: [Country] = Array(near.prefix(2)) + Array(sameContinent.prefix(2))
            + Array(near.dropFirst(2)) + rest
        for c in candidates where chosen.count < 3 {
            if !chosen.contains(c) { chosen.append(c) }
        }
        var all = [answer] + chosen
        all.shuffle(using: &rng)
        return all
    }

    private func uniqued(_ list: [Country], by key: KeyPath<Country, String>, keeping answer: Country) -> [Country] {
        var seen: Set<String> = [answer[keyPath: key]]
        return list.filter { c in
            if c == answer { return true }
            return seen.insert(c[keyPath: key]).inserted
        }
    }
}
