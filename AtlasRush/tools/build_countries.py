"""Builds AtlasRush/Resources/countries.json from Natural Earth 1:50m countries (public domain).

Usage: python3 build_countries.py path/to/ne_50m_admin_0_countries.geojson
Download: https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_countries.geojson
"""
import json, math, os, sys
from shapely.geometry import shape, Polygon, MultiPolygon
from country_info import INFO, CONTINENT

src = sys.argv[1]
out = os.path.join(os.path.dirname(__file__), "..", "AtlasRush", "Resources", "countries.json")
features = json.load(open(src))["features"]

def iso(p):
    c = p["ISO_A2_EH"]
    if c == "-99" and p["NAME"] == "Kosovo":
        return "XK"
    return c

def polys(geom):
    return list(geom.geoms) if isinstance(geom, MultiPolygon) else [geom]

def unwrap(p, shift):
    if not shift:
        return p
    ext = [((x + 360) if x < 0 else x, y) for x, y in p.exterior.coords]
    return Polygon(ext)

result = []
for f in features:
    p = f["properties"]
    code = iso(p)
    if code not in INFO:
        continue
    if p["TYPE"] == "Dependency":
        continue
    name, capital, currency, fact = INFO[code]
    geom = shape(f["geometry"])
    parts = polys(geom)
    minx, _, maxx, _ = geom.bounds
    shift = (maxx - minx) > 180  # crosses the antimeridian (Russia, Fiji, Kiribati...)
    parts = [unwrap(q, shift) for q in parts]
    parts.sort(key=lambda q: q.area, reverse=True)
    main = parts[0]
    total = sum(q.area for q in parts)
    mc = main.centroid

    # Outline parts: drop far-flung overseas bits and specks, keep the shape people recognise.
    outline = []
    for q in parts:
        far = math.hypot(q.centroid.x - mc.x, q.centroid.y - mc.y)
        limit = 70 if code == "US" else 25
        if q.area < total * 0.002 and len(outline) > 0:
            continue
        if far > limit and q.area < main.area * 0.5:
            continue
        outline.append(q)

    tol = max(0.02, min(0.25, math.sqrt(main.area) / 60))
    def enc(q, t):
        s = q.simplify(t, preserve_topology=True)
        if s.is_empty or not hasattr(s, "exterior"):
            return None
        pts = list(s.exterior.coords)
        if len(pts) < 4:
            return None
        return [[round(x, 2), round(y, 2)] for x, y in pts]

    outline_enc = [e for e in (enc(q, tol) for q in outline) if e]
    # Map parts: everything, at a fixed coarse tolerance so the world map stays light.
    map_enc = [e for e in (enc(q, 0.12) for q in parts if q.area > 0.01 or q is main) if e]
    cont = CONTINENT.get(code, p["CONTINENT"])
    result.append({
        "id": code,
        "name": name,
        "capital": capital,
        "currency": currency,
        "fact": fact,
        "continent": cont,
        "subregion": p["SUBREGION"],
        "population": int(p["POP_EST"]),
        "lat": round(mc.y, 2),
        "lon": round(mc.x if mc.x <= 180 else mc.x - 360, 2),
        "area": round(total, 3),
        # Scattered atolls and specks make poor outline questions.
        "outlineQuiz": main.area >= 0.08 and code not in {"KI", "MH", "FM", "TV", "NR", "PW", "MV", "SC", "TO"},
        "outline": outline_enc,
        "map": map_enc,
    })

missing = set(INFO) - {c["id"] for c in result}
print("missing geometry:", sorted(missing))
result.sort(key=lambda c: c["name"])
os.makedirs(os.path.dirname(out), exist_ok=True)
json.dump(result, open(out, "w"), separators=(",", ":"), ensure_ascii=False)
print(len(result), "countries,", os.path.getsize(out) // 1024, "KB")
