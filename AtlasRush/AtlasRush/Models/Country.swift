import Foundation

/// One country, loaded from Resources/countries.json (built from Natural Earth, public domain).
struct Country: Codable, Identifiable, Hashable {
    let id: String          // ISO 3166-1 alpha-2, e.g. "FR"
    let name: String
    let capital: String
    let currency: String
    let fact: String
    let continent: String
    let subregion: String
    let population: Int
    let lat: Double
    let lon: Double
    let area: Double
    let outlineQuiz: Bool
    /// Simplified polygons as [lon, lat] pairs, used for the outline questions.
    let outline: [[[Double]]]
    /// Coarser polygons for the world mastery map.
    let map: [[[Double]]]

    /// Flag emoji built from the two regional-indicator letters of the ISO code.
    var flag: String {
        id.uppercased().unicodeScalars
            .compactMap { UnicodeScalar(127397 + $0.value) }
            .map(String.init)
            .joined()
    }

    var populationText: String {
        let p = Double(population)
        if p >= 1_000_000_000 { return String(format: "%.1f billion", p / 1_000_000_000) }
        if p >= 1_000_000 { return String(format: "%.0f million", p / 1_000_000) }
        if p >= 1_000 { return String(format: "%.0f thousand", p / 1_000) }
        return "\(population)"
    }

    static func == (a: Country, b: Country) -> Bool { a.id == b.id }
    func hash(into hasher: inout Hasher) { hasher.combine(id) }
}

/// All countries, loaded once.
final class CountryStore {
    static let shared = CountryStore()

    let all: [Country]
    private let byID: [String: Country]

    private init() {
        guard let url = Bundle.main.url(forResource: "countries", withExtension: "json"),
              let data = try? Data(contentsOf: url),
              let list = try? JSONDecoder().decode([Country].self, from: data) else {
            assertionFailure("countries.json missing from the app bundle")
            all = []
            byID = [:]
            return
        }
        all = list
        byID = Dictionary(uniqueKeysWithValues: list.map { ($0.id, $0) })
    }

    subscript(id: String) -> Country? { byID[id] }

    /// Currencies used by exactly one country, so a currency question has one right answer.
    lazy var uniqueCurrencyCountries: [Country] = {
        let counts = Dictionary(grouping: all, by: \.currency).mapValues(\.count)
        return all.filter { counts[$0.currency] == 1 }
    }()
}
