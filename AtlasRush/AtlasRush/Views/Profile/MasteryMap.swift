import SwiftUI

/// World map coloured by how well the player knows each country. Tap a country for details.
struct MasteryMap: View {
    let progress: ProgressStore
    @Binding var selected: String?

    /// Map window: longitudes -180...190 (a little extra for Russia's far east), latitudes 84...-58.
    static let lonRange: ClosedRange<Double> = -180...190
    static let latTop = 84.0, latBottom = -58.0
    static var aspect: CGFloat { CGFloat((lonRange.upperBound - lonRange.lowerBound) / (latTop - latBottom)) }

    /// Country paths in map units (1 unit = 1 degree), built once.
    private static let paths: [(id: String, path: Path)] = CountryStore.shared.all.map { c in
        var p = Path()
        for poly in c.map {
            guard let first = poly.first else { continue }
            p.move(to: MasteryMap.point(first))
            for pt in poly.dropFirst() { p.addLine(to: MasteryMap.point(pt)) }
            p.closeSubpath()
        }
        return (c.id, p)
    }

    private static func point(_ p: [Double]) -> CGPoint {
        CGPoint(x: p[0] - lonRange.lowerBound, y: latTop - p[1])
    }

    var body: some View {
        GeometryReader { geo in
            let scale = geo.size.width / CGFloat(Self.lonRange.upperBound - Self.lonRange.lowerBound)
            Canvas { ctx, _ in
                ctx.scaleBy(x: scale, y: scale)
                for (id, path) in Self.paths {
                    ctx.fill(path, with: .color(color(for: id)))
                    let isSelected = id == selected
                    ctx.stroke(path, with: .color(isSelected ? .white : .black.opacity(0.35)),
                               lineWidth: (isSelected ? 2 : 0.5) / scale)
                }
            }
            .contentShape(Rectangle())
            .gesture(SpatialTapGesture().onEnded { value in
                let p = CGPoint(x: value.location.x / scale, y: value.location.y / scale)
                // Smallest matching country wins, so enclaves like Lesotho can be tapped.
                let hit = Self.paths
                    .filter { $0.path.contains(p) }
                    .min { $0.path.boundingRect.width * $0.path.boundingRect.height
                         < $1.path.boundingRect.width * $1.path.boundingRect.height }
                withAnimation(.snappy) { selected = hit?.id }
            })
        }
        .aspectRatio(Self.aspect, contentMode: .fit)
    }

    private func color(for id: String) -> Color {
        guard let stat = progress.stat(country: id), stat.seen > 0 else { return .white.opacity(0.14) }
        return Self.masteryColor(stat.accuracy)
    }

    static func masteryColor(_ accuracy: Double) -> Color {
        switch accuracy {
        case ..<0.5: Color(hex: 0xF87171)
        case ..<0.8: Color(hex: 0xFBBF24)
        default: Color(hex: 0x34D399)
        }
    }
}

struct MapLegend: View {
    var body: some View {
        HStack(spacing: 14) {
            item(.white.opacity(0.14), "Not seen")
            item(MasteryMap.masteryColor(0.2), "Shaky")
            item(MasteryMap.masteryColor(0.6), "Getting there")
            item(MasteryMap.masteryColor(0.9), "Mastered")
        }
        .font(.caption2)
        .foregroundStyle(.white.opacity(0.75))
    }

    private func item(_ color: Color, _ text: String) -> some View {
        HStack(spacing: 4) {
            Circle().fill(color).frame(width: 8, height: 8)
            Text(text)
        }
    }
}
