import React, { memo, useMemo } from 'react';
import { Text, View } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';
import { countries } from '../data';
import { Stat, accuracy } from '../engine/progress';

/** Map window: longitudes -180...190 (a little extra for Russia's far east), latitudes 84...-58. */
const LON0 = -180, LON1 = 190, LAT_TOP = 84, LAT_BOTTOM = -58;
export const MAP_ASPECT = (LON1 - LON0) / (LAT_TOP - LAT_BOTTOM);

/** Country paths in map units (1 unit = 1 degree), built once. */
const paths = countries.map((c) => ({
  id: c.id,
  d: c.map.map((poly) => poly.map(([x, y], i) => `${i ? 'L' : 'M'}${(x - LON0).toFixed(2)} ${(LAT_TOP - y).toFixed(2)}`).join('') + 'Z').join(''),
}));

export const masteryColor = (acc: number) => (acc < 0.5 ? '#F87171' : acc < 0.8 ? '#FBBF24' : '#34D399');
const UNSEEN = 'rgba(255,255,255,0.14)';

/** World map coloured by how well the player knows each country. Tap a country for details. */
export const MasteryMap = memo(function MasteryMap({ width, stats, version, selected, onSelect }: {
  width: number; stats: Record<string, Stat>; version: number; selected: string | null; onSelect: (id: string) => void;
}) {
  const fills = useMemo(() => paths.map((p) => {
    const s = stats[p.id];
    return s && s.seen > 0 ? masteryColor(accuracy(s)) : UNSEEN;
  }), [stats, version]);
  const scale = width / (LON1 - LON0);
  return (
    <Svg width={width} height={width / MAP_ASPECT}>
      <G scale={scale}>
        {paths.map((p, i) => (
          <Path key={p.id} d={p.d} fill={fills[i]} fillRule="evenodd"
            stroke={p.id === selected ? '#fff' : 'rgba(0,0,0,0.35)'} strokeWidth={(p.id === selected ? 2 : 0.5) / scale}
            onPress={() => onSelect(p.id)} />
        ))}
      </G>
    </Svg>
  );
});

export function MapLegend() {
  const item = (color: string, text: string) => (
    <View key={text} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color }} />
      <Text style={{ color: 'rgba(255,255,255,0.75)', fontSize: 11 }}>{text}</Text>
    </View>
  );
  return (
    <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
      {item(UNSEEN, 'Not seen')}
      {item(masteryColor(0.2), 'Shaky')}
      {item(masteryColor(0.6), 'Getting there')}
      {item(masteryColor(0.9), 'Mastered')}
    </View>
  );
}
