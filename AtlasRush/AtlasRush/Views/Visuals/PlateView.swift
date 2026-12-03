import SwiftUI

/// A stylised number plate, drawn from a `Plate` description.
struct PlateView: View {
    let plate: Plate

    private var tall: Bool { plate.top != nil || plate.topText != nil || plate.bottomText != nil }

    var body: some View {
        GeometryReader { geo in
            let h = geo.size.height
            let corner = h * (tall ? 0.08 : 0.12)
            VStack(spacing: 0) {
                if let top = plate.top {
                    HStack(spacing: h * 0.04) {
                        Text(top.text).font(.system(size: h * 0.11, weight: .bold))
                        if let e = top.emoji { Text(e).font(.system(size: h * 0.12)) }
                    }
                    .foregroundStyle(Color(hex: top.textColor))
                    .frame(maxWidth: .infinity)
                    .frame(height: h * 0.2)
                    .background(Color(hex: top.color))
                }
                HStack(spacing: 0) {
                    if let left = plate.left { band(left, height: h) }
                    VStack(spacing: 0) {
                        if let t = plate.topText {
                            Text(t)
                                .font(.system(size: h * 0.16, weight: .semibold, design: .serif).italic())
                                .foregroundStyle(Color(hex: plate.topTextColor ?? plate.foreground))
                                .lineLimit(1).minimumScaleFactor(0.4)
                        }
                        Text(plate.text)
                            .font(.system(size: h * (tall ? 0.42 : 0.62), weight: .heavy, design: .rounded))
                            .monospacedDigit()
                            .foregroundStyle(Color(hex: plate.foreground))
                            .lineLimit(1).minimumScaleFactor(0.3)
                        if let b = plate.bottomText {
                            Text(b)
                                .font(.system(size: h * 0.1, weight: .bold))
                                .tracking(1)
                                .foregroundStyle(Color(hex: plate.foreground))
                                .lineLimit(1).minimumScaleFactor(0.4)
                        }
                    }
                    .padding(.horizontal, h * 0.08)
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    if let right = plate.right { band(right, height: h) }
                }
                .overlay(alignment: .top) { stripe }
                .overlay(alignment: .bottom) { stripe }
            }
            .background(Color(hex: plate.background))
            .clipShape(RoundedRectangle(cornerRadius: corner, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: corner, style: .continuous)
                    .strokeBorder(Color(hex: plate.border), lineWidth: max(2, h * 0.03))
            )
            .overlay(
                RoundedRectangle(cornerRadius: corner, style: .continuous)
                    .fill(LinearGradient(colors: [.white.opacity(0.35), .clear, .black.opacity(0.08)],
                                         startPoint: .top, endPoint: .bottom))
                    .allowsHitTesting(false)
            )
        }
        .aspectRatio(tall ? 2.0 : 4.4, contentMode: .fit)
        .shadow(color: .black.opacity(0.45), radius: 18, y: 10)
    }

    @ViewBuilder private var stripe: some View {
        if let c = plate.edgeStripes {
            Rectangle().fill(Color(hex: c)).frame(height: 6)
        }
    }

    private func band(_ band: PlateBand, height h: CGFloat) -> some View {
        VStack(spacing: h * 0.03) {
            if band.euStars {
                EUStars().frame(width: h * 0.36, height: h * 0.36)
            } else if let e = band.emoji {
                Text(e).font(.system(size: h * 0.2))
            }
            if !band.text.isEmpty {
                Text(band.text)
                    .font(.system(size: h * (band.text.count > 3 ? 0.14 : 0.2), weight: .bold))
                    .multilineTextAlignment(.center)
                    .lineLimit(2).minimumScaleFactor(0.5)
                    .foregroundStyle(Color(hex: band.textColor))
            }
        }
        .padding(.horizontal, h * 0.04)
        .frame(width: h * (band.text.count > 3 ? 0.7 : 0.5))
        .frame(maxHeight: .infinity)
        .background(Color(hex: band.color))
    }
}

/// The ring of twelve yellow stars on the EU band.
struct EUStars: View {
    var body: some View {
        GeometryReader { geo in
            let r = min(geo.size.width, geo.size.height) / 2 * 0.78
            let star = min(geo.size.width, geo.size.height) * 0.16
            ZStack {
                ForEach(0..<12, id: \.self) { i in
                    let a = Double(i) / 12 * 2 * .pi
                    Image(systemName: "star.fill")
                        .font(.system(size: star))
                        .foregroundStyle(Color(hex: 0xFFCC00))
                        .offset(x: r * cos(a), y: r * sin(a))
                }
            }
            .frame(width: geo.size.width, height: geo.size.height)
        }
    }
}
