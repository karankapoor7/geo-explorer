import SwiftUI

/// The grown-ups area sits behind a simple math question, as Apple's Kids Category asks.
struct ParentAreaView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var unlocked = false

    var body: some View {
        NavigationStack {
            Group {
                if unlocked {
                    ParentDashboardView()
                } else {
                    ParentGateView { unlocked = true }
                }
            }
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Close") { dismiss() }
                }
            }
        }
    }
}

struct ParentGateView: View {
    let onPass: () -> Void

    @State private var a = Int.random(in: 6...9)
    @State private var b = Int.random(in: 6...9)
    @State private var answer = ""
    @State private var wrong = false
    @FocusState private var focused: Bool

    var body: some View {
        VStack(spacing: 20) {
            Spacer()
            Image(systemName: "lock.shield.fill")
                .font(.system(size: 60))
                .foregroundStyle(.tint)
            Text("For grown-ups only")
                .font(.title2.bold())
            Text("To continue, please answer:")
                .foregroundStyle(.secondary)
            Text("What is \(a) × \(b)?")
                .font(.title.bold())
            TextField("Answer", text: $answer)
                .keyboardType(.numberPad)
                .textFieldStyle(.roundedBorder)
                .font(.title2)
                .multilineTextAlignment(.center)
                .frame(maxWidth: 200)
                .focused($focused)
                .onSubmit(check)
            if wrong {
                Text("That's not right. Here's a new one.")
                    .foregroundStyle(.red)
            }
            Button("Continue", action: check)
                .buttonStyle(.borderedProminent)
                .controlSize(.large)
                .disabled(answer.isEmpty)
            Spacer()
        }
        .padding()
        .navigationTitle("Grown-ups")
        .navigationBarTitleDisplayMode(.inline)
        .onAppear { focused = true }
    }

    private func check() {
        if Int(answer.trimmingCharacters(in: .whitespaces)) == a * b {
            onPass()
        } else {
            wrong = true
            answer = ""
            a = Int.random(in: 6...9)
            b = Int.random(in: 6...9)
        }
    }
}

struct ParentDashboardView: View {
    @Environment(ProgressStore.self) private var progress
    @State private var confirmReset = false

    var body: some View {
        @Bindable var progress = progress
        let data = progress.data

        List {
            Section("Progress") {
                row("Countries explored", "\(data.stampedCountries.count) of \(GeoData.countries.count)")
                row("Continents visited", "\(data.visitedContinents.count) of \(ContinentID.allCases.count)")
                row("Oceans visited", "\(data.visitedOceans.count) of \(GeoData.oceans.count)")
                row("Badges earned", "\(data.badges.count) of \(Badge.allCases.count)")
                row("Games played", "\(data.gamesPlayed)")
                row("Daily challenges done", "\(data.dailyChallengesDone.count)")
            }

            Section("By continent") {
                ForEach(ContinentID.allCases.filter { !GeoData.countries(in: $0).isEmpty }) { continent in
                    let all = GeoData.countries(in: continent)
                    let done = all.filter { progress.hasStamp($0) }.count
                    VStack(alignment: .leading, spacing: 6) {
                        HStack {
                            Text("\(continent.info.emoji) \(continent.name)")
                            Spacer()
                            Text("\(done)/\(all.count)").foregroundStyle(.secondary).monospacedDigit()
                        }
                        ProgressView(value: Double(done), total: Double(all.count))
                            .tint(continent.color)
                    }
                    .padding(.vertical, 2)
                }
            }

            Section("Best game scores (out of \(QuizMaker.questionsPerRound))") {
                ForEach(GameKind.allCases) { kind in
                    row("\(kind.emoji) \(kind.title)", progress.bestScore(for: kind).map { "\($0)" } ?? "Not played yet")
                }
            }

            Section {
                Toggle("Pip reads aloud automatically", isOn: $progress.narrationOn)
                VStack(alignment: .leading) {
                    Text("Speaking speed")
                    Slider(value: $progress.speechRate, in: 0.3...0.55) {
                        Text("Speaking speed")
                    } minimumValueLabel: {
                        Image(systemName: "tortoise.fill")
                    } maximumValueLabel: {
                        Image(systemName: "hare.fill")
                    } onEditingChanged: { editing in
                        if !editing { Speaker.shared.speak("This is how fast I talk.") }
                    }
                }
            } header: {
                Text("Settings")
            } footer: {
                Text("Tapping words, flags and the speaker buttons always reads them aloud.")
            }

            Section {
                Text("Geo Explorer has no ads, no in-app purchases, no accounts and no tracking. Progress is saved only on this device and is never sent anywhere. The globe pictures come from Apple Maps, which needs an internet connection the first time; everything else works offline.")
                    .font(.footnote)
            } header: {
                Text("Privacy")
            }

            Section {
                Button("Reset all progress", role: .destructive) { confirmReset = true }
            }
        }
        .navigationTitle("Grown-ups")
        .navigationBarTitleDisplayMode(.inline)
        .confirmationDialog("Reset all progress?", isPresented: $confirmReset, titleVisibility: .visible) {
            Button("Reset stamps, badges and scores", role: .destructive) { progress.resetProgress() }
        } message: {
            Text("This can't be undone.")
        }
    }

    private func row(_ title: String, _ value: String) -> some View {
        HStack {
            Text(title)
            Spacer()
            Text(value).foregroundStyle(.secondary).monospacedDigit()
        }
    }
}
