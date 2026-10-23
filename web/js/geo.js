import { continents, oceans, countries } from './data.js';

export { continents, oceans, countries };

/** Flags are built from the two-letter country code, so no image files are needed. */
export function flag(code) {
  return [...code.toUpperCase()].map(ch => String.fromCodePoint(127397 + ch.charCodeAt(0))).join('');
}

export const continentById = id => continents.find(c => c.id === id);
export const oceanById = id => oceans.find(o => o.id === id);
export const countryById = id => countries.find(c => c.id === id);
export const countriesIn = continentId => countries.filter(c => c.continent === continentId);

/** Voice used to say a greeting, when the greeting is written in that language's own alphabet. */
export function greetingVoice(code) {
  const voices = {
    FR: 'fr-FR', DE: 'de-DE', CH: 'de-DE', IT: 'it-IT', ES: 'es-ES',
    MX: 'es-MX', CU: 'es-MX', CR: 'es-MX', AR: 'es-MX', PE: 'es-MX', CL: 'es-MX', CO: 'es-MX', EC: 'es-MX',
    BR: 'pt-BR', PT: 'pt-PT', NL: 'nl-NL', NO: 'nb-NO', ID: 'id-ID', VN: 'vi-VN',
  };
  return voices[code] || 'en-US';
}
