import Foundation

/// One mystery country per day, the same for the whole day.
struct DailyChallenge {
    let dayKey: String
    let country: Country

    static func today(_ date: Date = .now, calendar: Calendar = .current) -> DailyChallenge {
        let parts = calendar.dateComponents([.year, .month, .day], from: date)
        let key = String(format: "%04d-%02d-%02d", parts.year ?? 0, parts.month ?? 0, parts.day ?? 0)
        let dayNumber = calendar.ordinality(of: .day, in: .era, for: date) ?? 0
        // Step through the list by a number that shares no factor with 50, so days don't repeat in order.
        let index = (dayNumber * 17) % GeoData.countries.count
        return DailyChallenge(dayKey: key, country: GeoData.countries[index])
    }
}
