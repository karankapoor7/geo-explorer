import SwiftUI

@main
struct AtlasRushApp: App {
    @State private var progress = ProgressStore()

    var body: some Scene {
        WindowGroup {
            RootView()
                .environment(progress)
                .preferredColorScheme(.dark)
        }
    }
}

struct RootView: View {
    var body: some View {
        TabView {
            HomeView()
                .tabItem { Label("Play", systemImage: "play.circle.fill") }
            ProfileView()
                .tabItem { Label("You", systemImage: "globe.europe.africa.fill") }
        }
        .tint(.white)
    }
}

#Preview {
    RootView().environment(ProgressStore())
}
