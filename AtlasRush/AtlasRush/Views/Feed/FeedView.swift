import SwiftUI

/// The vertical, swipe-up feed of question cards (Reels / TikTok style).
/// Tap an answer, read the fun fact, swipe up for the next card.
struct FeedView: View {
    let mode: GameMode
    @Environment(ProgressStore.self) private var progress
    @Environment(\.dismiss) private var dismiss
    @State private var session: GameSession
    @State private var currentID: UUID?

    init(mode: GameMode, progress: ProgressStore) {
        self.mode = mode
        _session = State(initialValue: GameSession(mode: mode, progress: progress))
    }

    private var currentItem: FeedItem? {
        session.items.first(where: { $0.id == currentID }) ?? session.items.first
    }

    private var canSwipe: Bool {
        guard let item = currentItem else { return true }
        return session.isAnswered(item) || session.isOver
    }

    var body: some View {
        ZStack {
            CategoryBackground(category: currentItem?.question?.category)
                .animation(.easeInOut(duration: 0.6), value: currentItem?.question?.category)

            ScrollView(.vertical) {
                LazyVStack(spacing: 0) {
                    ForEach(session.items) { item in
                        card(for: item)
                            .containerRelativeFrame([.horizontal, .vertical])
                            .id(item.id)
                    }
                }
                .scrollTargetLayout()
            }
            .scrollTargetBehavior(.paging)
            .scrollPosition(id: $currentID)
            .scrollIndicators(.hidden)
            .scrollDisabled(!canSwipe)
        }
        .safeAreaInset(edge: .top, spacing: 0) {
            FeedHUD(session: session) { close() }
        }
        .preferredColorScheme(.dark)
        .sensoryFeedback(trigger: session.answerTick) { _, _ in
            session.lastCorrect ? .success : .error
        }
        .onAppear {
            if currentID == nil { currentID = session.items.first?.id }
            session.start()
        }
        .onDisappear { session.stop() }
        .onChange(of: currentID) { _, id in
            if let id { session.prepare(after: id) }
        }
        .onChange(of: session.isOver) { _, over in
            guard over, mode != .daily else { return }
            // Blitz timer ran out or survival lives are gone: jump to the results.
            Task { @MainActor in
                try? await Task.sleep(for: .milliseconds(900))
                withAnimation(.smooth) { currentID = session.items.last?.id }
            }
        }
    }

    @ViewBuilder private func card(for item: FeedItem) -> some View {
        switch item.kind {
        case .question(let q):
            QuestionCard(question: q, session: session) { answered(item) }
        case .summary:
            SummaryCard(session: session, progress: progress,
                        onPlayAgain: playAgain, onDone: close)
        }
    }

    private func answered(_ item: FeedItem) {
        guard mode.autoAdvance else { return }
        Task { @MainActor in
            try? await Task.sleep(for: .milliseconds(650))
            guard !session.isOver, currentID == item.id, let next = session.id(after: item.id) else { return }
            withAnimation(.smooth(duration: 0.35)) { currentID = next }
        }
    }

    private func playAgain() {
        session.stop()
        let fresh = GameSession(mode: mode, progress: progress)
        session = fresh
        currentID = fresh.items.first?.id
        fresh.start()
    }

    private func close() {
        session.stop()
        dismiss()
    }
}

/// Top bar: close button, mode name and the live score, timer or lives.
struct FeedHUD: View {
    let session: GameSession
    var onClose: () -> Void

    var body: some View {
        HStack(spacing: 12) {
            Button(action: onClose) {
                Image(systemName: "xmark")
                    .font(.system(size: 15, weight: .bold))
                    .frame(width: 38, height: 38)
                    .background(.ultraThinMaterial, in: Circle())
            }
            .accessibilityLabel("Close")

            VStack(alignment: .leading, spacing: 2) {
                Text(session.mode.title).font(.headline)
                if session.combo >= 3 {
                    Text("🔥 \(session.combo) in a row")
                        .font(.caption.weight(.bold))
                        .foregroundStyle(Color(hex: 0xFDBA74))
                        .transition(.opacity)
                }
            }
            Spacer()
            trailing
        }
        .foregroundStyle(.white)
        .padding(.horizontal, 16)
        .padding(.vertical, 8)
        .animation(.spring, value: session.combo)
    }

    @ViewBuilder private var trailing: some View {
        switch session.mode {
        case .daily:
            pill("\(min(session.answeredCount + 1, GameMode.dailyCount))/\(GameMode.dailyCount)", symbol: "calendar")
        case .blitz:
            HStack(spacing: 8) {
                BlitzTimer(endDate: session.endDate)
                pill("\(session.score)", symbol: "checkmark")
            }
        case .survival:
            HStack(spacing: 8) {
                HStack(spacing: 2) {
                    ForEach(0..<GameMode.survivalLives, id: \.self) { i in
                        Image(systemName: i < session.lives ? "heart.fill" : "heart")
                            .foregroundStyle(Color(hex: 0xF87171))
                            .symbolEffect(.bounce, value: session.lives)
                    }
                }
                .padding(.horizontal, 10).padding(.vertical, 7)
                .background(.ultraThinMaterial, in: Capsule())
                pill("\(session.score)", symbol: "checkmark")
            }
        default:
            pill("\(session.score)/\(session.answeredCount)", symbol: "checkmark")
        }
    }

    private func pill(_ text: String, symbol: String) -> some View {
        Label(text, systemImage: symbol)
            .font(.subheadline.weight(.bold))
            .monospacedDigit()
            .contentTransition(.numericText())
            .padding(.horizontal, 12).padding(.vertical, 8)
            .background(.ultraThinMaterial, in: Capsule())
            .animation(.spring, value: text)
    }
}

/// Countdown ring for the 60-second blitz.
struct BlitzTimer: View {
    let endDate: Date?

    var body: some View {
        TimelineView(.periodic(from: .now, by: 0.1)) { context in
            let remaining = max(0, (endDate ?? context.date.addingTimeInterval(GameMode.blitzSeconds))
                .timeIntervalSince(context.date))
            let fraction = remaining / GameMode.blitzSeconds
            ZStack {
                Circle().stroke(.white.opacity(0.2), lineWidth: 4)
                Circle()
                    .trim(from: 0, to: fraction)
                    .stroke(remaining < 10 ? Color(hex: 0xF87171) : .white,
                            style: StrokeStyle(lineWidth: 4, lineCap: .round))
                    .rotationEffect(.degrees(-90))
                Text("\(Int(remaining.rounded(.up)))")
                    .font(.system(size: 13, weight: .bold, design: .rounded))
                    .monospacedDigit()
            }
            .frame(width: 38, height: 38)
        }
    }
}
