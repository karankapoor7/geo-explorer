import SwiftUI
import MapKit

/// A spinnable 3D globe. Tap a continent, ocean or flag to hear its name and learn about it.
struct WorldMapView: View {
    enum Layer: String, CaseIterable, Identifiable {
        case continents = "Continents"
        case oceans = "Oceans"
        case countries = "Countries"
        var id: String { rawValue }
    }

    enum Selection: Identifiable {
        case continent(ContinentID)
        case ocean(Ocean)
        case country(Country)

        var id: String {
            switch self {
            case .continent(let c): return "continent-\(c.rawValue)"
            case .ocean(let o): return "ocean-\(o.id)"
            case .country(let c): return "country-\(c.id)"
            }
        }
    }

    @Environment(ProgressStore.self) private var progress
    @State private var layer: Layer = .continents
    @State private var selection: Selection?
    @State private var position: MapCameraPosition = WorldMapView.wholeGlobe

    private static let wholeGlobe = MapCameraPosition.camera(
        MapCamera(centerCoordinate: CLLocationCoordinate2D(latitude: 20, longitude: 10), distance: 28_000_000)
    )

    var body: some View {
        Map(position: $position) {
            ForEach(pins) { pin in
                Annotation(pin.name, coordinate: pin.coordinate) {
                    pinView(pin)
                }
                .annotationTitles(.hidden)
            }
        }
        .mapStyle(.imagery(elevation: .realistic))
        .mapControls {
            MapCompass()
        }
        .safeAreaInset(edge: .top) {
            VStack(spacing: 8) {
                Picker("Show", selection: $layer) {
                    ForEach(Layer.allCases) { Text($0.rawValue).tag($0) }
                }
                .pickerStyle(.segmented)
                .controlSize(.large)

                if layer == .countries && unlockedCountries.count < GeoData.countries.count {
                    Text("Visit a continent to see its flags here!")
                        .font(.kid(.subheadline))
                }
            }
            .padding()
            .background(.regularMaterial)
        }
        .overlay(alignment: .bottomTrailing) {
            Button {
                withAnimation(.easeInOut(duration: 1.2)) { position = Self.wholeGlobe }
            } label: {
                Label("Whole world", systemImage: "globe.americas.fill")
                    .font(.kid(.headline))
                    .padding(.horizontal, 18)
                    .padding(.vertical, 14)
                    .background(.regularMaterial, in: Capsule())
            }
            .padding()
        }
        .onChange(of: layer) { _, newValue in
            Speaker.shared.speak(newValue.rawValue)
        }
        .navigationTitle("Spin the Globe")
        .navigationBarTitleDisplayMode(.inline)
        .sheet(item: $selection) { item in
            NavigationStack {
                Group {
                    switch item {
                    case .continent(let id): ContinentDetailView(continent: id.info)
                    case .ocean(let ocean): OceanDetailView(ocean: ocean)
                    case .country(let country): CountryCardView(country: country)
                    }
                }
                .toolbar {
                    ToolbarItem(placement: .confirmationAction) {
                        Button("Done") { selection = nil }
                            .font(.kid(.headline))
                    }
                }
            }
            .badgeBanner()
            .environment(progress)
        }
    }

    private var unlockedCountries: [Country] {
        GeoData.countries.filter { progress.isUnlocked($0) }
    }

    /// One tappable spot on the globe.
    private struct Pin: Identifiable {
        let selection: Selection
        let name: String
        let emoji: String
        let color: Color
        let coordinate: CLLocationCoordinate2D
        var id: String { selection.id }
    }

    private var pins: [Pin] {
        switch layer {
        case .continents:
            return GeoData.continents.map {
                Pin(selection: .continent($0.id), name: $0.name, emoji: $0.emoji, color: $0.id.color, coordinate: $0.coordinate)
            }
        case .oceans:
            return GeoData.oceans.map {
                Pin(selection: .ocean($0), name: $0.name, emoji: $0.emoji, color: .blue, coordinate: $0.coordinate)
            }
        case .countries:
            return unlockedCountries.map {
                Pin(selection: .country($0), name: $0.name, emoji: $0.flag, color: $0.continent.color, coordinate: $0.coordinate)
            }
        }
    }

    @ViewBuilder
    private func pinView(_ pin: Pin) -> some View {
        Button {
            Speaker.shared.speak(pin.name)
            selection = pin.selection
        } label: {
            if case .country = pin.selection {
                // Flags only, so lots of countries fit on the globe.
                Text(pin.emoji)
                    .font(.system(size: 40))
                    .padding(4)
                    .background(Color.white.opacity(0.85), in: Circle())
            } else {
                HStack(spacing: 6) {
                    Text(pin.emoji).font(.system(size: 30))
                    Text(pin.name).font(.kid(.headline)).foregroundStyle(.white)
                }
                .padding(.horizontal, 14)
                .padding(.vertical, 10)
                .background(pin.color.gradient, in: Capsule())
                .overlay(Capsule().strokeBorder(.white, lineWidth: 3))
                .shadow(radius: 4)
            }
        }
        .buttonStyle(SquishButtonStyle())
        .accessibilityLabel(pin.name)
    }
}
