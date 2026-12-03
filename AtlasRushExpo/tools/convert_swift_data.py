"""Converts Atlas Rush's Swift content files (Trivia.swift, Plates.swift) into JSON
for the Expo app. Run: python3 tools/convert_swift_data.py <path to AtlasRush/AtlasRush/Content>"""
import json, re, sys, pathlib

src = pathlib.Path(sys.argv[1])
out = pathlib.Path(__file__).resolve().parent.parent / "src" / "data"

def scan(text):
    """Turn Swift constructor syntax into JSON, working token by token so string contents are left alone."""
    res, i, stack = [], 0, []
    while i < len(text):
        c, rest = text[i], text[i:]
        if c == '"':
            j = i + 1
            while text[j] != '"':
                j += 2 if text[j] == '\\' else 1
            res.append(text[i:j + 1]); i = j + 1; continue
        if rest.startswith('//'):
            i = text.index('\n', i); continue
        m = re.match(r'\.eu\("([^"]*)"\)', rest)
        if m:
            res.append('{"text": "%s", "euStars": true}' % m.group(1)); i += m.end(); continue
        m = re.match(r'(PlateBand|Plate|ClueItem)\(', rest)
        if m:
            res.append('{'); stack.append('{'); i += m.end(); continue
        m = re.match(r'0x([0-9A-Fa-f]{6})', rest)
        if m:
            res.append(str(int(m.group(1), 16))); i += m.end(); continue
        m = re.match(r'([A-Za-z]+):', rest)
        if m:
            res.append('"%s":' % m.group(1)); i += m.end(); continue
        if c == ')':
            stack.pop(); res.append('}'); i += 1; continue
        res.append(c); i += 1
    s = re.sub(r',(\s*[\]}])', r'\1', ''.join(res))
    return json.loads(s)

def array(text, name):
    start = text.index('= [', text.index(f'static let {name}')) + 2
    depth, i = 0, start
    while True:
        c = text[i]
        if c == '"':
            i += 1
            while text[i] != '"':
                i += 2 if text[i] == '\\' else 1
        elif c == '[': depth += 1
        elif c == ']':
            depth -= 1
            if depth == 0: break
        i += 1
    return scan(text[start:i + 1])

trivia = (src / "Trivia.swift").read_text()
plates = (src / "Plates.swift").read_text()
json.dump({k: array(trivia, k) for k in ("wonders", "foods", "cities")},
          open(out / "trivia.json", "w"), ensure_ascii=False, indent=1)
json.dump(array(plates, "all"), open(out / "plates.json", "w"), ensure_ascii=False, indent=1)
print("ok")
