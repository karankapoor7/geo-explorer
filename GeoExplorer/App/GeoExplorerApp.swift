import SwiftUI

@main
struct GeoExplorerApp: App {
    @State private var progress = ProgressStore()

    var body: some Scene {
        WindowGroup {
            HomeView()
                .environment(progress)
        }
    }
}
