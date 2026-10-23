import SwiftUI

/// A country's flag and name, with a stamp mark once it is in the passport.
struct FlagTile: View {
    let country: Country
    var locked = false
    var stamped = false

    var body: some View {
        VStack(spacing: 6) {
            Text(locked ? "🔒" : country.flag)
                .font(.system(size: 54))
            Text(locked ? "Locked" : country.name)
                .font(.kid(.subheadline))
                .foregroundStyle(locked ? Color.secondary : Color.primary)
                .lineLimit(2)
                .minimumScaleFactor(0.7)
                .multilineTextAlignment(.center)
        }
        .frame(maxWidth: .infinity, minHeight: 120)
        .kidCard(country.continent.color)
        .overlay(alignment: .topTrailing) {
            if stamped {
                Image(systemName: "checkmark.seal.fill")
                    .font(.title2)
                    .foregroundStyle(.green)
                    .padding(8)
            }
        }
        .opacity(locked ? 0.6 : 1)
        .accessibilityElement(children: .combine)
        .accessibilityLabel(locked ? "Locked country" : country.name + (stamped ? ", stamped" : ""))
    }
}
