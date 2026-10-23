import Foundation
import Observation

/// Everything the child has done. It is stored only on this device and is never sent anywhere.
struct ProgressData: Codable, Equatable {
    var stampedCountries: Set<String> = []
    var visitedContinents: Set<ContinentID> = []
    var visitedOceans: Set<String> = []
    var badges: Set<Badge> = []
    var bestScores: [String: Int] = [:] // keyed by GameKind raw value
    var gamesPlayed = 0
    var dailyChallengesDone: Set<String> = [] // "yyyy-MM-dd"
    var narrationOn = true
    var speechRate: Float = 0.42

    init() {}

    // Missing keys fall back to defaults, so progress survives when new fields are added later.
    init(from decoder: Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        let d = ProgressData()
        stampedCountries = try c.decodeIfPresent(Set<String>.self, forKey: .stampedCountries) ?? d.stampedCountries
        visitedContinents = try c.decodeIfPresent(Set<ContinentID>.self, forKey: .visitedContinents) ?? d.visitedContinents
        visitedOceans = try c.decodeIfPresent(Set<String>.self, forKey: .visitedOceans) ?? d.visitedOceans
        badges = try c.decodeIfPresent(Set<Badge>.self, forKey: .badges) ?? d.badges
        bestScores = try c.decodeIfPresent([String: Int].self, forKey: .bestScores) ?? d.bestScores
        gamesPlayed = try c.decodeIfPresent(Int.self, forKey: .gamesPlayed) ?? d.gamesPlayed
        dailyChallengesDone = try c.decodeIfPresent(Set<String>.self, forKey: .dailyChallengesDone) ?? d.dailyChallengesDone
        narrationOn = try c.decodeIfPresent(Bool.self, forKey: .narrationOn) ?? d.narrationOn
        speechRate = try c.decodeIfPresent(Float.self, forKey: .speechRate) ?? d.speechRate
    }
}

@Observable
final class ProgressStore {
    private(set) var data: ProgressData

    /// The most recently earned badge, shown as a celebration banner.
    var newBadge: Badge?

    @ObservationIgnored private let defaults: UserDefaults
    @ObservationIgnored private let storageKey = "geoExplorer.progress.v1"

    init(defaults: UserDefaults = .standard) {
        self.defaults = defaults
        if let saved = defaults.data(forKey: storageKey),
           let decoded = try? JSONDecoder().decode(ProgressData.self, from: saved) {
            data = decoded
        } else {
            data = ProgressData()
        }
        Speaker.shared.rate = data.speechRate
    }

    // MARK: Exploring

    func hasStamp(_ country: Country) -> Bool {
        data.stampedCountries.contains(country.id)
    }

    /// Adds a passport stamp. Returns true when the stamp is new.
    @discardableResult
    func stamp(_ country: Country) -> Bool {
        guard !hasStamp(country) else { return false }
        data.stampedCountries.insert(country.id)
        // Opening a country card also counts as visiting its continent.
        data.visitedContinents.insert(country.continent)
        commit()
        return true
    }

    func isVisited(_ continent: ContinentID) -> Bool {
        data.visitedContinents.contains(continent)
    }

    func visit(_ continent: ContinentID) {
        guard !isVisited(continent) else { return }
        data.visitedContinents.insert(continent)
        commit()
    }

    func isVisited(_ ocean: Ocean) -> Bool {
        data.visitedOceans.contains(ocean.id)
    }

    func visit(_ ocean: Ocean) {
        guard !isVisited(ocean) else { return }
        data.visitedOceans.insert(ocean.id)
        commit()
    }

    /// Countries unlock once the child has visited their continent.
    func isUnlocked(_ country: Country) -> Bool {
        isVisited(country.continent) || hasStamp(country)
    }

    // MARK: Games

    func bestScore(for kind: GameKind) -> Int? {
        data.bestScores[kind.rawValue]
    }

    func recordGame(_ kind: GameKind, score: Int, outOf total: Int) {
        data.gamesPlayed += 1
        data.bestScores[kind.rawValue] = max(score, data.bestScores[kind.rawValue] ?? 0)
        if score == total {
            award(kind.badge)
        }
        commit()
    }

    // MARK: Daily challenge

    func isDailyDone(_ challenge: DailyChallenge) -> Bool {
        data.dailyChallengesDone.contains(challenge.dayKey)
    }

    func completeDaily(_ challenge: DailyChallenge) {
        guard !isDailyDone(challenge) else { return }
        data.dailyChallengesDone.insert(challenge.dayKey)
        commit()
    }

    // MARK: Settings

    var narrationOn: Bool {
        get { data.narrationOn }
        set { data.narrationOn = newValue; save() }
    }

    var speechRate: Float {
        get { data.speechRate }
        set {
            data.speechRate = newValue
            Speaker.shared.rate = newValue
            save()
        }
    }

    func resetProgress() {
        let narration = data.narrationOn
        let rate = data.speechRate
        data = ProgressData()
        data.narrationOn = narration
        data.speechRate = rate
        newBadge = nil
        save()
    }

    // MARK: Private

    private func commit() {
        checkBadges()
        save()
    }

    private func checkBadges() {
        let stamps = data.stampedCountries.count
        if stamps >= 1 { award(.firstStamp) }
        if stamps >= 10 { award(.tenStamps) }
        if stamps >= 25 { award(.twentyFiveStamps) }
        if stamps >= GeoData.countries.count { award(.allStamps) }
        if data.visitedContinents.count >= ContinentID.allCases.count { award(.allContinents) }
        if data.visitedOceans.count >= GeoData.oceans.count { award(.allOceans) }
        if data.dailyChallengesDone.count >= 3 { award(.dailyStar) }
    }

    private func award(_ badge: Badge) {
        guard !data.badges.contains(badge) else { return }
        data.badges.insert(badge)
        newBadge = badge
    }

    private func save() {
        if let encoded = try? JSONEncoder().encode(data) {
            defaults.set(encoded, forKey: storageKey)
        }
    }
}
