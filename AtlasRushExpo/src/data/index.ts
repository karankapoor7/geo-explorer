// Question data, converted from the SwiftUI Atlas Rush app (see tools/convert_swift_data.py).
// Country shapes come from Natural Earth (public domain).
import countriesJson from './countries.json';
import platesJson from './plates.json';
import triviaJson from './trivia.json';

export type Country = {
  id: string; // ISO 3166-1 alpha-2, e.g. "FR"
  name: string;
  capital: string;
  currency: string;
  fact: string;
  continent: string;
  subregion: string;
  population: number;
  lat: number;
  lon: number;
  area: number;
  outlineQuiz: boolean;
  /** Tiny countries with detailed outlines from Natural Earth 1:10m (see tools/add_microstates.py). */
  micro?: boolean;
  /** Simplified polygons as [lon, lat] pairs, used for outline questions. */
  outline: number[][][];
  /** Coarser polygons for the mastery map. */
  map: number[][][];
};

export type PlateBand = {
  color?: number;
  text: string;
  textColor?: number;
  euStars?: boolean;
  emoji?: string;
};

export type Plate = {
  countryID: string;
  text: string;
  background?: number;
  foreground?: number;
  border?: number;
  left?: PlateBand;
  right?: PlateBand;
  top?: PlateBand;
  topText?: string;
  topTextColor?: number;
  bottomText?: string;
  edgeStripes?: number;
  fact: string;
};

export type ClueItem = { countryID: string; emoji: string; name: string; clue: string; fact: string };

export const countries = countriesJson as Country[];
export const plates = platesJson as Plate[];
export const wonders = triviaJson.wonders as ClueItem[];
export const foods = triviaJson.foods as ClueItem[];
export const cities = triviaJson.cities as ClueItem[];

const byID = new Map(countries.map((c) => [c.id, c]));
export const country = (id: string) => byID.get(id);

/** Flag emoji built from the two regional-indicator letters of the ISO code. */
export const flagOf = (id: string) =>
  String.fromCodePoint(...[...id.toUpperCase()].map((ch) => 127397 + ch.charCodeAt(0)));

/** Currencies used by exactly one country, so a currency question has one right answer. */
export const uniqueCurrencyCountries: Country[] = (() => {
  const counts = new Map<string, number>();
  for (const c of countries) counts.set(c.currency, (counts.get(c.currency) ?? 0) + 1);
  return countries.filter((c) => counts.get(c.currency) === 1);
})();

export const hex = (n: number | undefined, fallback = '#ffffff') =>
  n === undefined ? fallback : '#' + n.toString(16).padStart(6, '0');
