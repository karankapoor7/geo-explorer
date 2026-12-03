import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Plate, PlateBand, hex } from '../data';

/** A stylised number plate, drawn from a `Plate` description. Generated designs, not photos. */
export function PlateView({ plate, width }: { plate: Plate; width: number }) {
  const tall = !!(plate.top || plate.topText || plate.bottomText);
  const h = width / (tall ? 2.0 : 4.4);
  const fg = hex(plate.foreground, '#111111');
  const corner = h * (tall ? 0.08 : 0.12);

  const band = (b: PlateBand) => {
    const wide = b.text.length > 3;
    return (
      <View style={{ width: h * (wide ? 0.7 : 0.5), backgroundColor: hex(b.color, '#003399'), alignItems: 'center',
        justifyContent: 'center', paddingHorizontal: h * 0.04, gap: h * 0.03 }}>
        {b.euStars ? <EUStars size={h * 0.36} /> : b.emoji ? <Text style={{ fontSize: h * 0.18 }}>{b.emoji}</Text> : null}
        {b.text ? (
          <Text adjustsFontSizeToFit numberOfLines={2} style={{ color: hex(b.textColor), fontWeight: '800', textAlign: 'center',
            fontSize: h * (wide ? 0.14 : 0.2) }}>{b.text}</Text>
        ) : null}
      </View>
    );
  };

  const stripe = plate.edgeStripes !== undefined
    ? <View style={{ height: 6, backgroundColor: hex(plate.edgeStripes) }} /> : null;

  return (
    <View style={{ width, height: h, borderRadius: corner, overflow: 'hidden', backgroundColor: hex(plate.background),
      borderWidth: Math.max(2, h * 0.03), borderColor: hex(plate.border, '#111111'),
      shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 18, shadowOffset: { width: 0, height: 10 }, elevation: 12 }}>
      {plate.top && (
        <View style={{ height: h * 0.2, backgroundColor: hex(plate.top.color, '#003399'), flexDirection: 'row',
          alignItems: 'center', justifyContent: 'center', gap: h * 0.04 }}>
          <Text style={{ color: hex(plate.top.textColor), fontSize: h * 0.1, fontWeight: '800' }}>{plate.top.text}</Text>
          {plate.top.emoji && <Text style={{ fontSize: h * 0.1 }}>{plate.top.emoji}</Text>}
        </View>
      )}
      <View style={{ flex: 1, flexDirection: 'row' }}>
        {plate.left && band(plate.left)}
        <View style={{ flex: 1 }}>
          {stripe}
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: h * 0.08 }}>
            {plate.topText && (
              <Text numberOfLines={1} adjustsFontSizeToFit style={{ color: hex(plate.topTextColor ?? plate.foreground, '#111111'),
                fontSize: h * 0.15, fontStyle: 'italic', fontWeight: '600' }}>{plate.topText}</Text>
            )}
            <Text numberOfLines={1} adjustsFontSizeToFit style={{ color: fg, fontWeight: '900',
              fontSize: h * (tall ? 0.4 : 0.58), letterSpacing: 1 }}>{plate.text}</Text>
            {plate.bottomText && (
              <Text numberOfLines={1} adjustsFontSizeToFit style={{ color: fg, fontSize: h * 0.1, fontWeight: '800',
                letterSpacing: 1 }}>{plate.bottomText}</Text>
            )}
          </View>
          {stripe}
        </View>
        {plate.right && band(plate.right)}
      </View>
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(255,255,255,0.08)', bottom: '55%' }]} />
    </View>
  );
}

/** The ring of twelve yellow stars on the EU band. */
function EUStars({ size }: { size: number }) {
  const r = (size / 2) * 0.78;
  const star = size * 0.2;
  return (
    <View style={{ width: size, height: size }}>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * 2 * Math.PI;
        return (
          <Text key={i} style={{ position: 'absolute', color: '#FFCC00', fontSize: star, lineHeight: star * 1.1,
            width: star, textAlign: 'center',
            left: size / 2 + r * Math.cos(a) - star / 2, top: size / 2 + r * Math.sin(a) - star * 0.55 }}>★</Text>
        );
      })}
    </View>
  );
}
