import SwiftUI

/// Pip the penguin, the app's guide. Pip says things out loud when narration is on.
struct MascotBubble: View {
    let message: String
    var speaksOnAppear = true

    @Environment(ProgressStore.self) private var progress
    @State private var bounce = false

    var body: some View {
        HStack(alignment: .bottom, spacing: 10) {
            Text("🐧")
                .font(.system(size: 60))
                .offset(y: bounce ? -6 : 0)
                .animation(.easeInOut(duration: 0.6).repeatCount(3, autoreverses: true), value: bounce)
                .accessibilityHidden(true)

            Text(message)
                .font(.kid(.headline, weight: .semibold))
                .foregroundStyle(.primary)
                .padding(14)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(Color(.secondarySystemGroupedBackground), in: BubbleShape())
                .shadow(color: .black.opacity(0.08), radius: 4, y: 2)
        }
        .contentShape(Rectangle())
        .onTapGesture { say() }
        .accessibilityElement(children: .combine)
        .accessibilityLabel("Pip says: \(message)")
        .accessibilityAddTraits(.isButton)
        .task(id: message) {
            if speaksOnAppear && progress.narrationOn {
                say()
            }
        }
    }

    private func say() {
        bounce.toggle()
        Speaker.shared.speak(message)
    }
}

/// A speech bubble with a little tail pointing at Pip.
private struct BubbleShape: Shape {
    func path(in rect: CGRect) -> Path {
        var path = Path(roundedRect: rect, cornerRadius: 18, style: .continuous)
        path.move(to: CGPoint(x: rect.minX + 4, y: rect.maxY - 22))
        path.addLine(to: CGPoint(x: rect.minX - 10, y: rect.maxY - 8))
        path.addLine(to: CGPoint(x: rect.minX + 4, y: rect.maxY - 8))
        path.closeSubpath()
        return path
    }
}
