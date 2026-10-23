import SwiftUI

extension Font {
    /// The app's friendly rounded type.
    static func kid(_ style: Font.TextStyle, weight: Font.Weight = .bold) -> Font {
        .system(style, design: .rounded, weight: weight)
    }
}

/// A big, colorful, squishy button that is easy for small fingers to hit.
struct KidButtonStyle: ButtonStyle {
    var color: Color = .accentColor

    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.kid(.title3))
            .foregroundStyle(.white)
            .multilineTextAlignment(.center)
            .padding(.horizontal, 16)
            .padding(.vertical, 12)
            .frame(maxWidth: .infinity, minHeight: 64)
            .background(color.gradient, in: RoundedRectangle(cornerRadius: 22, style: .continuous))
            .shadow(color: color.opacity(0.35), radius: configuration.isPressed ? 2 : 6, y: configuration.isPressed ? 1 : 4)
            .scaleEffect(configuration.isPressed ? 0.95 : 1)
            .animation(.spring(response: 0.25, dampingFraction: 0.6), value: configuration.isPressed)
    }
}

/// Makes any tappable card shrink a little when pressed.
struct SquishButtonStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? 0.94 : 1)
            .animation(.spring(response: 0.25, dampingFraction: 0.6), value: configuration.isPressed)
    }
}

struct CardModifier: ViewModifier {
    var color: Color = .white

    func body(content: Content) -> some View {
        content
            .padding()
            .background(Color(.secondarySystemGroupedBackground), in: RoundedRectangle(cornerRadius: 24, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 24, style: .continuous)
                    .strokeBorder(color.opacity(0.5), lineWidth: 3)
            )
    }
}

extension View {
    func kidCard(_ color: Color = .accentColor) -> some View {
        modifier(CardModifier(color: color))
    }

    /// The soft sky background used behind every screen.
    func skyBackground() -> some View {
        background(
            LinearGradient(colors: [Color.cyan.opacity(0.18), Color.yellow.opacity(0.12)],
                           startPoint: .top, endPoint: .bottom)
            .ignoresSafeArea()
        )
    }
}

/// One to three stars, used to show game scores.
struct StarsView: View {
    let score: Int
    let total: Int
    var size: CGFloat = 22

    var stars: Int {
        guard total > 0 else { return 0 }
        let ratio = Double(score) / Double(total)
        if ratio >= 0.9 { return 3 }
        if ratio >= 0.6 { return 2 }
        return score > 0 ? 1 : 0
    }

    var body: some View {
        HStack(spacing: 2) {
            ForEach(0..<3, id: \.self) { i in
                Image(systemName: i < stars ? "star.fill" : "star")
                    .foregroundStyle(i < stars ? Color.yellow : Color.secondary)
            }
        }
        .font(.system(size: size))
        .accessibilityLabel("\(stars) out of 3 stars")
    }
}
