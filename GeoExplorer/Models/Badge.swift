import Foundation

enum Badge: String, CaseIterable, Identifiable, Codable {
    case firstStamp, tenStamps, twentyFiveStamps, allStamps
    case allContinents, allOceans
    case flagMaster, capitalChamp, globeTrotter
    case dailyStar

    var id: String { rawValue }

    var title: String {
        switch self {
        case .firstStamp: return "First Stamp"
        case .tenStamps: return "Explorer"
        case .twentyFiveStamps: return "Adventurer"
        case .allStamps: return "World Traveler"
        case .allContinents: return "Continent Hopper"
        case .allOceans: return "Ocean Sailor"
        case .flagMaster: return "Flag Master"
        case .capitalChamp: return "Capital Champ"
        case .globeTrotter: return "Globe Trotter"
        case .dailyStar: return "Daily Star"
        }
    }

    var emoji: String {
        switch self {
        case .firstStamp: return "🎫"
        case .tenStamps: return "🧭"
        case .twentyFiveStamps: return "🎒"
        case .allStamps: return "🏆"
        case .allContinents: return "🌍"
        case .allOceans: return "⛵"
        case .flagMaster: return "🚩"
        case .capitalChamp: return "🏛️"
        case .globeTrotter: return "🌐"
        case .dailyStar: return "⭐"
        }
    }

    var howToEarn: String {
        switch self {
        case .firstStamp: return "Get your first passport stamp"
        case .tenStamps: return "Collect 10 stamps"
        case .twentyFiveStamps: return "Collect 25 stamps"
        case .allStamps: return "Collect every stamp"
        case .allContinents: return "Visit all 7 continents"
        case .allOceans: return "Visit all 5 oceans"
        case .flagMaster: return "Get 10 out of 10 in Flag Match"
        case .capitalChamp: return "Get 10 out of 10 in Capital Quiz"
        case .globeTrotter: return "Get 10 out of 10 in Where in the World"
        case .dailyStar: return "Finish 3 daily challenges"
        }
    }
}
