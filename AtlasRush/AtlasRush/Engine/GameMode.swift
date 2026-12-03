import SwiftUI

enum GameMode: Identifiable, Hashable {
    case daily
    case endless
    case blitz
    case survival
    case weakSpots
    case category(Category)

    var id: String {
        switch self {
        case .daily: "daily"
        case .endless: "endless"
        case .blitz: "blitz"
        case .survival: "survival"
        case .weakSpots: "weak"
        case .category(let c): "cat-\(c.rawValue)"
        }
    }

    var title: String {
        switch self {
        case .daily: "Daily Puzzle"
        case .endless: "For You"
        case .blitz: "60s Blitz"
        case .survival: "Survival"
        case .weakSpots: "Weak Spots"
        case .category(let c): c.title
        }
    }

    var symbol: String {
        switch self {
        case .daily: "calendar"
        case .endless: "infinity"
        case .blitz: "bolt.fill"
        case .survival: "heart.fill"
        case .weakSpots: "target"
        case .category(let c): c.symbol
        }
    }

    /// Blitz moves on by itself; the other modes wait for a swipe.
    var autoAdvance: Bool { self == .blitz }

    static let blitzSeconds: Double = 60
    static let survivalLives = 3
    static let dailyCount = 10
    static let dailyPlan: [Category] = [.outline, .flag, .plate, .wonder, .capital,
                                       .food, .outline, .currency, .city, .flag]
}
