import SwiftUI

/// The kinds of question cards in the feed.
enum Category: String, CaseIterable, Codable, Identifiable {
    case outline, flag, plate, wonder, food, currency, capital, city

    var id: String { rawValue }

    var title: String {
        switch self {
        case .outline: "Outlines"
        case .flag: "Flags"
        case .plate: "Number Plates"
        case .wonder: "Wonders"
        case .food: "Food"
        case .currency: "Currency"
        case .capital: "Capitals"
        case .city: "Skylines"
        }
    }

    var subtitle: String {
        switch self {
        case .outline: "Name the country from its shape"
        case .flag: "Every flag on Earth"
        case .plate: "Spot the country from its plate"
        case .wonder: "Famous places and landmarks"
        case .food: "Where is this dish from?"
        case .currency: "Who pays with what"
        case .capital: "Classic capital cities"
        case .city: "Name the city from its skyline"
        }
    }

    var symbol: String {
        switch self {
        case .outline: "scribble.variable"
        case .flag: "flag.fill"
        case .plate: "car.fill"
        case .wonder: "building.columns.fill"
        case .food: "fork.knife"
        case .currency: "banknote.fill"
        case .capital: "star.fill"
        case .city: "building.2.fill"
        }
    }

    /// Two colours used for this category's background gradient.
    var colors: [Color] {
        switch self {
        case .outline: [Color(hex: 0x2E1A87), Color(hex: 0x0B6E99)]
        case .flag: [Color(hex: 0x8A1538), Color(hex: 0x3A1C71)]
        case .plate: [Color(hex: 0x1F2937), Color(hex: 0x0F766E)]
        case .wonder: [Color(hex: 0x7C2D12), Color(hex: 0x9D174D)]
        case .food: [Color(hex: 0x9A3412), Color(hex: 0x854D0E)]
        case .currency: [Color(hex: 0x14532D), Color(hex: 0x0E7490)]
        case .capital: [Color(hex: 0x1E3A8A), Color(hex: 0x6D28D9)]
        case .city: [Color(hex: 0x0F172A), Color(hex: 0x7E22CE)]
        }
    }

    var accent: Color {
        switch self {
        case .outline: Color(hex: 0x67E8F9)
        case .flag: Color(hex: 0xFDA4AF)
        case .plate: Color(hex: 0x5EEAD4)
        case .wonder: Color(hex: 0xFDBA74)
        case .food: Color(hex: 0xFCD34D)
        case .currency: Color(hex: 0x86EFAC)
        case .capital: Color(hex: 0xA5B4FC)
        case .city: Color(hex: 0xD8B4FE)
        }
    }
}

extension Color {
    init(hex: UInt32, opacity: Double = 1) {
        self.init(.sRGB,
                  red: Double((hex >> 16) & 0xFF) / 255,
                  green: Double((hex >> 8) & 0xFF) / 255,
                  blue: Double(hex & 0xFF) / 255,
                  opacity: opacity)
    }
}
