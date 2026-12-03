import Foundation

/// A coloured strip on a number plate (the EU band, a flag band, a Mercosur top band...).
struct PlateBand: Hashable {
    var color: UInt32 = 0x003399
    var text: String
    var textColor: UInt32 = 0xFFFFFF
    /// Draws the ring of EU stars above the text.
    var euStars: Bool = false
    /// Small emoji shown above the text, such as a flag.
    var emoji: String? = nil
}

/// A stylised number plate drawn in SwiftUI. These are generated designs, not photos,
/// so there is nothing to license. Real plates vary by region and year.
struct Plate: Hashable {
    let countryID: String
    let text: String
    var background: UInt32 = 0xFFFFFF
    var foreground: UInt32 = 0x111111
    var border: UInt32 = 0x111111
    var left: PlateBand? = nil
    var right: PlateBand? = nil
    var top: PlateBand? = nil
    var topText: String? = nil
    var topTextColor: UInt32? = nil
    var bottomText: String? = nil
    /// Red stripes along the top and bottom edges (Austria).
    var edgeStripes: UInt32? = nil
    let fact: String
}

extension PlateBand {
    /// The blue EU band with its ring of stars and a country code.
    static func eu(_ code: String) -> PlateBand { PlateBand(text: code, euStars: true) }
}

enum PlateData {
    static let all: [Plate] = [
        Plate(countryID: "FR", text: "AB-123-CD", left: .eu("F"),
              right: PlateBand(text: "75", emoji: "⚜️"),
              fact: "French plates stay with the car for life. The blue band on the right shows a region logo and a department number of the owner's choice."),
        Plate(countryID: "DE", text: "B·MW 1234", left: .eu("D"),
              fact: "German plates start with a city or district code: B is Berlin, M is Munich, HH is Hamburg."),
        Plate(countryID: "IT", text: "AB 123CD", left: .eu("I"),
              right: PlateBand(text: "RM", emoji: "2024"),
              fact: "Italian plates have a blue band on both sides. The right one can show the year and the province, like RM for Rome."),
        Plate(countryID: "ES", text: "1234 BCD", left: .eu("E"),
              fact: "Spanish plates skip vowels entirely, so no plate can spell a word."),
        Plate(countryID: "NL", text: "12-ABC-3", background: 0xF7C600, left: .eu("NL"),
              fact: "Dutch plates are yellow on the front and back, and the letter-number pattern changes every few years."),
        Plate(countryID: "GB", text: "AB12 CDE", background: 0xF7C600,
              left: PlateBand(color: 0x00843D, text: "UK"),
              fact: "UK plates are white at the front and yellow at the back. The two digits show when the car was registered."),
        Plate(countryID: "BE", text: "1-ABC-123", foreground: 0xA6192E, border: 0xA6192E, left: .eu("B"),
              fact: "Belgian plates use red characters, and they belong to the driver, not the car."),
        Plate(countryID: "PT", text: "AA-00-AA", left: .eu("P"),
              right: PlateBand(color: 0xF4C300, text: "24\n03", textColor: 0x111111),
              fact: "The yellow strip on Portuguese plates shows the year and month the car was first registered."),
        Plate(countryID: "PL", text: "WA 12345", left: .eu("PL"),
              fact: "The first letter of a Polish plate shows the region: W is Masovia, home to Warsaw."),
        Plate(countryID: "SE", text: "ABC 12A", left: .eu("S"),
              fact: "A Swedish plate follows the car for its whole life. Since 2019 the last character can be a letter."),
        Plate(countryID: "NO", text: "EL 12345",
              left: PlateBand(text: "N", emoji: "🇳🇴"),
              fact: "Norwegian plates starting with EL, EK or EV belong to electric cars, which make up most new sales there."),
        Plate(countryID: "CH", text: "ZH 123456",
              left: PlateBand(color: 0xFFFFFF, text: "", textColor: 0x111111, emoji: "🇨🇭"),
              fact: "Swiss plates start with the canton: ZH is Zurich, GE is Geneva, and the canton's coat of arms sits on the right."),
        Plate(countryID: "AT", text: "W 12345 X", left: .eu("A"), edgeStripes: 0xC8102E,
              fact: "Austrian plates have red stripes along the top and bottom, echoing the red-white-red flag."),
        Plate(countryID: "DK", text: "AB 12 345", border: 0xC8102E, left: .eu("DK"),
              fact: "Danish plates have a thin red border around the edge."),
        Plate(countryID: "FI", text: "ABC-123", left: .eu("FIN"),
              fact: "Finland's code on the EU band is FIN, one of the few three-letter codes in the EU."),
        Plate(countryID: "IE", text: "251-D-12345", left: .eu("IRL"), topText: "BAILE ÁTHA CLIATH",
              fact: "Irish plates start with the year (251 means early 2025), then the county: D is Dublin, written in Irish on top."),
        Plate(countryID: "GR", text: "IKA-1234", left: .eu("GR"),
              fact: "Greek plates only use letters that look the same in the Greek and Latin alphabets."),
        Plate(countryID: "CZ", text: "1A2 3456", left: .eu("CZ"),
              fact: "The second character on a Czech plate shows the region: A is Prague."),
        Plate(countryID: "HU", text: "AA BB-123", left: .eu("H"),
              fact: "Hungary's EU code is H, from Hungaria. Its 2022 format has four letters and three numbers."),
        Plate(countryID: "LU", text: "AB 1234", background: 0xF7C600, left: .eu("L"),
              fact: "Luxembourg's plates are yellow, like its neighbour the Netherlands."),
        Plate(countryID: "RU", text: "А123ВС",
              right: PlateBand(color: 0xFFFFFF, text: "77\nRUS", textColor: 0x111111, emoji: "🇷🇺"),
              fact: "The number on the right of a Russian plate is the region code: 77 is Moscow."),
        Plate(countryID: "UA", text: "AA 1234 BB",
              left: PlateBand(text: "UA", emoji: "🇺🇦"),
              fact: "The first two letters on a Ukrainian plate show the region: AA is Kyiv."),
        Plate(countryID: "TR", text: "34 ABC 123",
              left: PlateBand(text: "TR"),
              fact: "Turkish plates start with the province number: 34 is Istanbul and 06 is Ankara."),
        Plate(countryID: "US", text: "8ABC123", foreground: 0x1B2A6B, border: 0x9CA3AF,
              topText: "California", topTextColor: 0xC8102E,
              fact: "Every US state designs its own plates. California's has its name in red script over blue characters."),
        Plate(countryID: "CA", text: "ABCD 123", foreground: 0x1F3A93, border: 0x1F3A93,
              topText: "ONTARIO", topTextColor: 0x1F3A93, bottomText: "YOURS TO DISCOVER",
              fact: "Each Canadian province has its own plates. Ontario's slogan 'Yours to Discover' has been on them since 1982."),
        Plate(countryID: "BR", text: "ABC1D23",
              top: PlateBand(text: "BRASIL", emoji: "🇧🇷"),
              fact: "Brazil uses the shared Mercosur plate, with a blue band on top. Its format mixes letters and numbers: ABC1D23."),
        Plate(countryID: "AR", text: "AB 123 CD",
              top: PlateBand(text: "REPÚBLICA ARGENTINA", emoji: "🇦🇷"),
              fact: "Argentina uses the Mercosur design too, but its format is two letters, three numbers, two letters."),
        Plate(countryID: "JP", text: "さ 12-34", foreground: 0x1E6B3A, border: 0x1E6B3A,
              topText: "品川 300", topTextColor: 0x1E6B3A,
              fact: "Japanese private cars have white plates with green text. Yellow plates mean tiny kei cars."),
        Plate(countryID: "CN", text: "京A·12345", background: 0x0A3D91, foreground: 0xFFFFFF, border: 0xFFFFFF,
              fact: "Chinese plates start with a character for the province: 京 is Beijing. Electric cars get green plates."),
        Plate(countryID: "IN", text: "MH 12 AB 1234",
              left: PlateBand(color: 0xFFFFFF, text: "IND", textColor: 0x1F3A93),
              fact: "Indian plates start with the state: MH is Maharashtra, DL is Delhi, KA is Karnataka."),
        Plate(countryID: "AU", text: "ABC12D", background: 0xF7C600, bottomText: "NSW",
              fact: "Each Australian state has its own plates. New South Wales is known for black on yellow."),
        Plate(countryID: "ZA", text: "AB 12 CD GP",
              fact: "South African plates end with a province code: GP is Gauteng, home to Johannesburg."),
        Plate(countryID: "AE", text: "A 12345",
              left: PlateBand(color: 0xFFFFFF, text: "DUBAI", textColor: 0x111111),
              fact: "Very short Dubai plate numbers are status symbols. One sold for about 55 million dirhams in 2023."),
        Plate(countryID: "IL", text: "123-45-678", background: 0xF7C600,
              left: PlateBand(text: "IL", emoji: "🇮🇱"),
              fact: "Israeli plates are yellow and use only numbers."),
        Plate(countryID: "SG", text: "SBA 1234 A", background: 0x111111, foreground: 0xFFFFFF, border: 0x555555,
              fact: "The last letter on a Singapore plate is a check letter calculated from the rest of the plate."),
        Plate(countryID: "KR", text: "12가 3456",
              fact: "South Korean plates include a Hangul syllable between the numbers."),
        Plate(countryID: "TH", text: "1กข 1234", bottomText: "กรุงเทพมหานคร",
              fact: "Thai plates show the province in Thai script along the bottom. This one says Bangkok."),
        Plate(countryID: "ID", text: "B 1234 ABC",
              fact: "Indonesian plates start with a region letter: B is Jakarta. They switched from black to white plates in 2022."),
    ]
}
