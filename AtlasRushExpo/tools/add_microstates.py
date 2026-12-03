"""Gives the smallest countries detailed outlines from Natural Earth 1:10m (public domain), and flags
them as microstates. The 1:50m data the app was built from draws them as boxes.

Usage:
  npm i world-atlas@2 topojson-client@3 && node tools/dump_world_atlas_10m.js   # writes c10m.geojson
  python3 tools/add_microstates.py c10m.geojson
Needs shapely.
"""
import json, math, pathlib, sys
from shapely.geometry import shape, MultiPolygon, Polygon

# ISO alpha-2 -> ISO numeric (the id used in world-atlas).
NUMERIC = {'VA': '336', 'MC': '492', 'TV': '798', 'NR': '520', 'MV': '462', 'SM': '674', 'SC': '690',
           'LI': '438', 'MH': '584', 'KN': '659', 'GD': '308', 'VC': '670', 'MT': '470', 'PW': '585',
           'BB': '052', 'AG': '028', 'TO': '776', 'SG': '702', 'FM': '583', 'LC': '662', 'AD': '020',
           'BH': '048', 'DM': '212', 'KI': '296', 'ST': '678', 'CV': '132', 'LU': '442', 'KM': '174',
           'MU': '480', 'WS': '882'}

src = json.load(open(sys.argv[1]))['features']
by_id = {f.get('id'): f for f in src}
path = pathlib.Path(__file__).resolve().parent.parent / 'src' / 'data' / 'countries.json'
countries = json.load(open(path))

def parts_of(geom):
    parts = list(geom.geoms) if isinstance(geom, MultiPolygon) else [geom]
    minx, _, maxx, _ = geom.bounds
    if maxx - minx > 180:  # crosses the antimeridian
        parts = [Polygon([((x + 360) if x < 0 else x, y) for x, y in p.exterior.coords]) for p in parts]
    return sorted(parts, key=lambda p: p.area, reverse=True)

for c in countries:
    num = NUMERIC.get(c['id'])
    if not num:
        continue
    f = by_id[num]
    parts = parts_of(shape(f['geometry']))
    main = parts[0]
    mc = main.centroid
    # Keep the island group around the main island, so far-flung atolls don't shrink the picture to dust.
    keep = [p for p in parts if p is main or math.hypot(p.centroid.x - mc.x, p.centroid.y - mc.y) < 4]
    tol = max(0.0004, math.sqrt(main.area) / 90)
    out = []
    for p in keep:
        s = p.simplify(tol, preserve_topology=True)
        if s.is_empty or not hasattr(s, 'exterior') or len(s.exterior.coords) < 4:
            continue
        out.append([[round(x, 4), round(y, 4)] for x, y in s.exterior.coords])
    c['outline'] = out
    c['micro'] = True
    print(c['id'], c['name'], len(out), sum(len(o) for o in out))

json.dump(countries, open(path, 'w'), ensure_ascii=False, separators=(',', ':'))
