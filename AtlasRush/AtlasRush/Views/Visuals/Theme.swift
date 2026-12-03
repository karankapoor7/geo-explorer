import SwiftUI

/// Animated gradient backdrop that changes colour with the current card's category.
struct CategoryBackground: View {
    var category: Category?

    var body: some View {
        let colors = category?.colors ?? [Color(hex: 0x111827), Color(hex: 0x1E1B4B)]
        ZStack {
            Color(hex: 0x07070C)
            LinearGradient(colors: colors, startPoint: .topLeading, endPoint: .bottomTrailing)
                .opacity(0.9)
            RadialGradient(colors: [.white.opacity(0.12), .clear], center: .topTrailing,
                           startRadius: 10, endRadius: 420)
            RadialGradient(colors: [.black.opacity(0.55), .clear], center: .bottom,
                           startRadius: 40, endRadius: 520)
        }
        .ignoresSafeArea()
    }
}

struct CategoryChip: View {
    let category: Category

    var body: some View {
        Label(category.title, systemImage: category.symbol)
            .font(.footnote.weight(.semibold))
            .padding(.horizontal, 12).padding(.vertical, 6)
            .background(.ultraThinMaterial, in: Capsule())
            .overlay(Capsule().strokeBorder(category.accent.opacity(0.5), lineWidth: 1))
            .foregroundStyle(category.accent)
    }
}

/// A frosted glass card used across the app.
struct FrostedCard: ViewModifier {
    var radius: CGFloat = 24
    func body(content: Content) -> some View {
        content
            .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: radius, style: .continuous))
            .overlay(RoundedRectangle(cornerRadius: radius, style: .continuous)
                .strokeBorder(.white.opacity(0.12), lineWidth: 1))
    }
}

extension View {
    func frosted(radius: CGFloat = 24) -> some View { modifier(FrostedCard(radius: radius)) }
}

/// A gentle press effect for big tappable cards.
struct PressableStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? 0.97 : 1)
            .animation(.spring(response: 0.25, dampingFraction: 0.7), value: configuration.isPressed)
    }
}
