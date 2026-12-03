import SwiftUI

/// Draws a country's outline from [lon, lat] polygons, scaled to fit.
/// Longitude is squeezed by cos(latitude) so shapes look right away from the equator.
struct CountryShape: Shape {
    let polygons: [[[Double]]]

    func path(in rect: CGRect) -> Path {
        var minX = Double.infinity, maxX = -Double.infinity
        var minY = Double.infinity, maxY = -Double.infinity
        for poly in polygons {
            for p in poly where p.count == 2 {
                minX = min(minX, p[0]); maxX = max(maxX, p[0])
                minY = min(minY, p[1]); maxY = max(maxY, p[1])
            }
        }
        guard minX.isFinite, maxX > minX, maxY > minY else { return Path() }
        let k = cos((minY + maxY) / 2 * .pi / 180)
        let w = (maxX - minX) * k
        let h = maxY - minY
        let s = min(Double(rect.width) / w, Double(rect.height) / h)
        let ox = Double(rect.midX) - w * s / 2
        let oy = Double(rect.midY) - h * s / 2

        var path = Path()
        for poly in polygons {
            guard let first = poly.first, first.count == 2 else { continue }
            path.move(to: CGPoint(x: ox + (first[0] - minX) * k * s, y: oy + (maxY - first[1]) * s))
            for p in poly.dropFirst() where p.count == 2 {
                path.addLine(to: CGPoint(x: ox + (p[0] - minX) * k * s, y: oy + (maxY - p[1]) * s))
            }
            path.closeSubpath()
        }
        return path
    }
}

struct OutlineVisual: View {
    let countryID: String
    var accent: Color = .white

    var body: some View {
        if let country = CountryStore.shared[countryID] {
            CountryShape(polygons: country.outline)
                .fill(LinearGradient(colors: [.white, accent.opacity(0.85)],
                                     startPoint: .topLeading, endPoint: .bottomTrailing))
                .shadow(color: accent.opacity(0.6), radius: 24)
                .padding(8)
        }
    }
}
