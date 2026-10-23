import SwiftUI

/// Shows a celebration banner whenever a new badge is earned.
struct BadgeBannerModifier: ViewModifier {
    @Environment(ProgressStore.self) private var progress

    func body(content: Content) -> some View {
        content.overlay(alignment: .top) {
            if let badge = progress.newBadge {
                HStack(spacing: 12) {
                    Text(badge.emoji).font(.system(size: 44))
                    VStack(alignment: .leading, spacing: 2) {
                        Text("New badge!").font(.kid(.subheadline)).foregroundStyle(.secondary)
                        Text(badge.title).font(.kid(.title3))
                    }
                    Spacer(minLength: 0)
                }
                .padding()
                .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 24, style: .continuous))
                .overlay(RoundedRectangle(cornerRadius: 24, style: .continuous).strokeBorder(.yellow, lineWidth: 3))
                .padding(.horizontal)
                .transition(.move(edge: .top).combined(with: .opacity))
                .onTapGesture { progress.newBadge = nil }
                .task(id: badge) {
                    Speaker.shared.speak("Hooray! You earned the \(badge.title) badge!")
                    try? await Task.sleep(for: .seconds(3.5))
                    withAnimation { progress.newBadge = nil }
                }
            }
        }
        .animation(.spring, value: progress.newBadge)
    }
}

extension View {
    func badgeBanner() -> some View {
        modifier(BadgeBannerModifier())
    }
}
