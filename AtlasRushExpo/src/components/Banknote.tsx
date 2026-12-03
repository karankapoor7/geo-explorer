import React from 'react';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Line, Rect, Stop, Text as SvgText } from 'react-native-svg';
import { currencySymbols, noteValue } from '../data/currencySymbols';

/** A drawn banknote for the currency questions: guilloche pattern, medallion with the currency symbol. */
export function Banknote({ name, width }: { name: string; width: number }) {
  const w = 340, h = 170; // drawn in these units, scaled to `width`
  const symbol = currencySymbols[name] ?? '¤';
  const value = noteValue(name);
  const symSize = symbol.length <= 1 ? 64 : symbol.length === 2 ? 46 : symbol.length === 3 ? 36 : 28;
  return (
    <Svg width={width} height={(width * h) / w} viewBox={`0 0 ${w} ${h}`}>
      <Defs>
        <LinearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#D1FAE5" />
          <Stop offset="0.55" stopColor="#6EE7B7" />
          <Stop offset="1" stopColor="#0E7490" />
        </LinearGradient>
        <LinearGradient id="shine" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <Stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
        </LinearGradient>
        <LinearGradient id="medal" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#ECFDF5" />
          <Stop offset="1" stopColor="#A7F3D0" />
        </LinearGradient>
      </Defs>
      <Rect x="2" y="2" width={w - 4} height={h - 4} rx="12" fill="url(#paper)" stroke="#064E3B" strokeOpacity="0.5" strokeWidth="1.5" />
      <Rect x="10" y="10" width={w - 20} height={h - 20} rx="8" fill="none" stroke="#064E3B" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 3" />
      {/* Guilloche rosette */}
      <G opacity="0.35">
        {Array.from({ length: 14 }, (_, i) => (
          <Ellipse key={i} cx="95" cy={h / 2} rx="70" ry="22" fill="none" stroke="#064E3B" strokeWidth="0.8"
            transform={`rotate(${(i * 180) / 14} 95 ${h / 2})`} />
        ))}
      </G>
      {/* Wavy security lines */}
      <G opacity="0.25">
        {Array.from({ length: 9 }, (_, i) => (
          <Line key={i} x1="170" y1={22 + i * 15} x2={w - 18} y2={30 + i * 15} stroke="#064E3B" strokeWidth="0.7" />
        ))}
      </G>
      {/* Security thread */}
      <Rect x="190" y="2" width="6" height={h - 4} fill="#064E3B" opacity="0.28" />
      {/* Medallion with the symbol */}
      <Circle cx="262" cy={h / 2} r="48" fill="url(#medal)" stroke="#065F46" strokeWidth="2" />
      <Circle cx="262" cy={h / 2} r="41" fill="none" stroke="#065F46" strokeOpacity="0.5" strokeWidth="1" />
      <SvgText x="262" y={h / 2 + symSize * 0.35} fontSize={symSize} fontWeight="800" fill="#064E3B" textAnchor="middle">{symbol}</SvgText>
      {/* Values in the corners */}
      <SvgText x="20" y="38" fontSize="26" fontWeight="900" fill="#064E3B">{value}</SvgText>
      <SvgText x={w - 20} y={h - 18} fontSize="22" fontWeight="900" fill="#064E3B" textAnchor="end" opacity="0.8">{value}</SvgText>
      <SvgText x="20" y={h - 20} fontSize="11" fontWeight="700" fill="#064E3B" letterSpacing="2" opacity="0.75">
        {name.toUpperCase()}
      </SvgText>
      <Rect x="2" y="2" width={w - 4} height={h - 4} rx="12" fill="url(#shine)" />
    </Svg>
  );
}
