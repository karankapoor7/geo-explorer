import React, { useMemo } from 'react';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { country } from '../data';

/**
 * Draws a country's outline from [lon, lat] polygons, scaled to fit.
 * Longitude is squeezed by cos(latitude) so shapes look right away from the equator.
 */
export function CountryShape({ countryID, size, accent }: { countryID: string; size: number; accent: string }) {
  const d = useMemo(() => {
    const polys = country(countryID)?.outline ?? [];
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const poly of polys) for (const [x, y] of poly) {
      minX = Math.min(minX, x); maxX = Math.max(maxX, x);
      minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
    if (!isFinite(minX) || maxX <= minX || maxY <= minY) return '';
    const k = Math.cos(((minY + maxY) / 2) * Math.PI / 180);
    const w = (maxX - minX) * k, h = maxY - minY;
    const s = Math.min(size / w, size / h);
    const ox = size / 2 - (w * s) / 2, oy = size / 2 - (h * s) / 2;
    return polys.map((poly) => poly.map(([x, y], i) =>
      `${i ? 'L' : 'M'}${(ox + (x - minX) * k * s).toFixed(1)} ${(oy + (maxY - y) * s).toFixed(1)}`).join('') + 'Z').join('');
  }, [countryID, size]);

  return (
    <Svg width={size} height={size}>
      <Defs>
        <LinearGradient id="fill" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#ffffff" />
          <Stop offset="1" stopColor={accent} stopOpacity={0.9} />
        </LinearGradient>
      </Defs>
      {/* The stroke keeps tiny atolls (Tuvalu, Kiribati...) visible as dots */}
      <Path d={d} fill="url(#fill)" fillRule="evenodd" stroke={accent} strokeWidth={2.5} strokeLinejoin="round" />
    </Svg>
  );
}
