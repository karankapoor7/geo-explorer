import SwiftUI
import CoreLocation

enum ContinentID: String, CaseIterable, Identifiable, Codable {
    case northAmerica, southAmerica, europe, africa, asia, oceania, antarctica

    var id: String { rawValue }

    var info: Continent { GeoData.continent(self) }
    var name: String { info.name }

    var color: Color {
        switch self {
        case .northAmerica: return .orange
        case .southAmerica: return .green
        case .europe: return .blue
        case .africa: return .yellow
        case .asia: return .red
        case .oceania: return .teal
        case .antarctica: return .cyan
        }
    }
}

struct Continent: Identifiable {
    let id: ContinentID
    let name: String
    let emoji: String
    let latitude: Double
    let longitude: Double
    let size: String
    let funFact: String

    var coordinate: CLLocationCoordinate2D { .init(latitude: latitude, longitude: longitude) }
    var countries: [Country] { GeoData.countries(in: id) }
}

struct Ocean: Identifiable, Hashable {
    let id: String
    let name: String
    let emoji: String
    let latitude: Double
    let longitude: Double
    let funFact: String

    var coordinate: CLLocationCoordinate2D { .init(latitude: latitude, longitude: longitude) }
}

/// A thing with a name and an emoji, such as a landmark, animal or food.
struct Picture: Hashable {
    let name: String
    let emoji: String
}

struct Country: Identifiable, Hashable {
    let id: String // ISO 3166 alpha-2 code
    let name: String
    let continent: ContinentID
    let capital: String
    let population: String
    let language: String
    let greeting: String
    let landmark: Picture
    let animal: Picture
    let food: Picture
    let latitude: Double
    let longitude: Double
    let funFact: String

    /// Flags are built from the country code, so no image files are needed.
    var flag: String {
        id.uppercased().unicodeScalars
            .compactMap { UnicodeScalar(127397 + $0.value) }
            .map(String.init)
            .joined()
    }

    var coordinate: CLLocationCoordinate2D { .init(latitude: latitude, longitude: longitude) }

    /// Voice used to say the greeting, when the greeting is written in that language's own alphabet.
    var greetingVoice: String {
        switch id {
        case "FR": return "fr-FR"
        case "DE", "CH": return "de-DE"
        case "IT": return "it-IT"
        case "ES": return "es-ES"
        case "MX", "CU", "CR", "AR", "PE", "CL", "CO", "EC": return "es-MX"
        case "BR": return "pt-BR"
        case "PT": return "pt-PT"
        case "NL": return "nl-NL"
        case "NO": return "nb-NO"
        case "ID": return "id-ID"
        case "VN": return "vi-VN"
        default: return "en-US"
        }
    }
}
