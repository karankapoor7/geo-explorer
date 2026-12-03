import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { Plate, PlateBand, hex } from '../data';

/** Narrow, plate-style lettering that ships with the phone (no font download needed). */
const plateFont = Platform.select({ ios: 'AvenirNextCondensed-Bold', android: 'sans-serif-condensed', default: undefined });

/** Stamped-metal look: light edge on top, dark edge below. */
const embossed = (dark: boolean) => ({
  textShadowColor: dark ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.75)',
  textShadowOffset: { width: 0, height: dark ? -1 : 1 },
  textShadowRadius: 0.5,
});

/** A screw head with a slot. */
function Screw({ size, style }: { size: number; style: object }) {
  return (
    <View style={[{ position: 'absolute', width: size, height: size, borderRadius: size / 2, overflow: 'hidden',
      borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.35)' }, style]}>
      <LinearGradient colors={['#F3F4F6', '#9CA3AF']} style={StyleSheet.absoluteFill} />
      <View style={{ position: 'absolute', left: size * 0.18, right: size * 0.18, top: size / 2 - 0.75, height: 1.5,
        backgroundColor: 'rgba(0,0,0,0.45)', transform: [{ rotate: '35deg' }] }} />
    </View>
  );
}

/** A number plate drawn from a `Plate` description: stamped lettering, screws and a metal sheen. Generated, not photos. */
export function PlateView({ plate, width }: { plate: Plate; width: number }) {
  const tall = !!(plate.top || plate.topText || plate.bottomText);
  const h = width / (tall ? 2.0 : 4.4);
  const fg = hex(plate.foreground, '#111111');
  const corner = h * (tall ? 0.08 : 0.12);
  const darkPlate = (plate.background ?? 0xffffff) < 0x777777;
  const screw = Math.max(6, h * (tall ? 0.06 : 0.1));

  const band = (b: PlateBand) => {
    const wide = b.text.length > 3;
    return (
      <View style={{ width: h * (wide ? 0.7 : 0.5), backgroundColor: hex(b.color, '#003399'), alignItems: 'center',
        justifyContent: 'center', paddingHorizontal: h * 0.04, gap: h * 0.03 }}>
        {b.euStars ? <EUStars size={h * 0.36} /> : b.emoji ? <Text style={{ fontSize: h * 0.18 }}>{b.emoji}</Text> : null}
        {b.text ? (
          <Text adjustsFontSizeToFit numberOfLines={2} style={{ color: hex(b.textColor), fontWeight: '800', textAlign: 'center', fontFamily: plateFont,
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
            <Text numberOfLines={1} adjustsFontSizeToFit style={[{ color: fg, fontWeight: plateFont ? undefined : '900',
              fontFamily: plateFont, fontSize: h * (tall ? 0.44 : 0.66), letterSpacing: h * 0.02 }, embossed(darkPlate)]}>{plate.text}</Text>
            {plate.bottomText && (
              <Text numberOfLines={1} adjustsFontSizeToFit style={{ color: fg, fontSize: h * 0.1, fontWeight: '800',
                letterSpacing: 1 }}>{plate.bottomText}</Text>
            )}
          </View>
          {stripe}
        </View>
        {plate.right && band(plate.right)}
      </View>
      <Screw size={screw} style={{ left: '30%', top: tall ? h * 0.24 : h * 0.06 }} />
      <Screw size={screw} style={{ right: '30%', top: tall ? h * 0.24 : h * 0.06 }} />
      {/* Metal sheen and a thin inner rim, like a pressed aluminium plate */}
      <LinearGradient pointerEvents="none" colors={['rgba(255,255,255,0.45)', 'rgba(255,255,255,0)', 'rgba(0,0,0,0.10)']}
        locations={[0, 0.45, 1]} style={StyleSheet.absoluteFill} />
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { margin: Math.max(2, h * 0.035), borderRadius: corner * 0.7,
        borderWidth: 1, borderColor: darkPlate ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.18)' }]} />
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
