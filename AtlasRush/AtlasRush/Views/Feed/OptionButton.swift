import SwiftUI

struct OptionButton: View {
    enum Look { case idle, correct, wrong, faded }

    let option: AnswerOption
    let look: Look
    let accent: Color
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: 12) {
                if let emoji = option.emoji {
                    Text(emoji).font(.system(size: 64))
                        .frame(maxWidth: .infinity)
                } else {
                    Text(option.label)
                        .font(.system(.title3, design: .rounded).weight(.semibold))
                        .multilineTextAlignment(.leading)
                        .lineLimit(2).minimumScaleFactor(0.7)
                    Spacer(minLength: 0)
                }
                if look == .correct || look == .wrong {
                    Image(systemName: look == .correct ? "checkmark.circle.fill" : "xmark.circle.fill")
                        .font(.title2)
                        .transition(.scale.combined(with: .opacity))
                }
            }
            .foregroundStyle(.white)
            .padding(.horizontal, 18)
            .padding(.vertical, option.emoji == nil ? 16 : 8)
            .frame(maxWidth: .infinity, minHeight: 58)
            .background(fillStyle, in: RoundedRectangle(cornerRadius: 18, style: .continuous))
            .overlay(RoundedRectangle(cornerRadius: 18, style: .continuous)
                .strokeBorder(borderColor, lineWidth: look == .idle ? 1 : 2))
            .opacity(look == .faded ? 0.45 : 1)
            .contentShape(RoundedRectangle(cornerRadius: 18))
        }
        .buttonStyle(PressableStyle())
        .accessibilityLabel(option.label)
        .accessibilityValue(look == .correct ? "Correct" : look == .wrong ? "Wrong" : "")
    }

    private var fillStyle: AnyShapeStyle {
        switch look {
        case .correct: AnyShapeStyle(Color(hex: 0x10B981).opacity(0.85))
        case .wrong: AnyShapeStyle(Color(hex: 0xEF4444).opacity(0.85))
        case .idle, .faded: AnyShapeStyle(.ultraThinMaterial)
        }
    }

    private var borderColor: Color {
        switch look {
        case .correct: Color(hex: 0x6EE7B7)
        case .wrong: Color(hex: 0xFCA5A5)
        case .idle: .white.opacity(0.15)
        case .faded: .clear
        }
    }
}
