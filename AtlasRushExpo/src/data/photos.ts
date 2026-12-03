// Real photos for wonders, food and skylines, loaded live from Wikipedia while playing.
// Most Wikipedia lead photos are Creative Commons licensed: fine for testing, but before publishing
// add a credits screen with each photo's author and licence, or swap in owned/licensed photos.

/** Wikipedia article titles where the item name isn't already the article title. */
const titles: Record<string, string> = {
  'Great Wall': 'Great Wall of China', 'Pyramids of Giza': 'Giza pyramid complex', 'Moai of Rapa Nui': 'Moai',
  "St. Basil's Cathedral": "Saint Basil's Cathedral", 'Kilimanjaro': 'Mount Kilimanjaro', 'Acropolis': 'Acropolis of Athens',
  'Lalibela': 'Rock-hewn Churches, Lalibela', 'Plitvice Lakes': 'Plitvice Lakes National Park',
  'Injera with wat': 'Injera', 'Tacos al pastor': 'Al pastor', 'Adobo': 'Philippine adobo', 'Plov': 'Pilaf',
  'Momo': 'Momo (food)', 'Fish amok': 'Amok trey', 'Jerk chicken': 'Jerk (cooking)', 'New York': 'New York City',
};

const cache = new Map<string, string | null>();
const pending = new Map<string, Promise<string | null>>();

/** URL of a ~640px photo for the item, or null if Wikipedia has none (or the phone is offline). */
export function photoFor(name: string): Promise<string | null> {
  if (cache.has(name)) return Promise.resolve(cache.get(name)!);
  let p = pending.get(name);
  if (!p) {
    const title = encodeURIComponent((titles[name] ?? name).replace(/ /g, '_'));
    p = fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`, {
      headers: { 'Api-User-Agent': 'AtlasRush/1.0 (geography quiz app)' },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!j || j.type === 'disambiguation') return null;
        const src: string | undefined = j.thumbnail?.source ?? j.originalimage?.source;
        if (!src) return null;
        return src.replace(/\/\d+px-/, '/640px-');
      })
      .catch(() => null)
      .then((url) => { cache.set(name, url); pending.delete(name); return url; });
    pending.set(name, p);
  }
  return p;
}

export const cachedPhoto = (name: string) => cache.get(name);
