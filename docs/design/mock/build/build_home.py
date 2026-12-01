"""Render the landing mock: expands [[en||ne]] pairs and fills the map and lists from the repo's real data.

Usage, from the repository root:
  python3 docs/design/mock/build/build_home.py . docs/design/mock/build/home.template.html docs/design/mock/build/river.json docs/design/mock/index.html

river.json is the river path published with the flood imagery (cdn.prod.verifiednepal.com, river.json).
"""
import json, math, re, sys

repo, template, river_path, out = sys.argv[1:5]
NE_DIGITS = str.maketrans("0123456789", "०१२३४५६७८९")


def pair(en, ne):
    return f'<span lang="en">{en}</span><span lang="ne">{ne}</span>'


# --- map projection -------------------------------------------------------
LON0, LON1, LAT0, LAT1 = 84.30, 85.78, 27.58, 28.68
K = 520
COS = math.cos(math.radians(28.1))
W, H = round((LON1 - LON0) * COS * K), round((LAT1 - LAT0) * K)


def xy(lon, lat):
    return round((lon - LON0) * COS * K, 1), round((LAT1 - lat) * K, 1)


river = json.load(open(river_path))["features"][0]["geometry"]["coordinates"]
pts = [xy(lon, lat) for lon, lat in river[::3]] + [xy(*river[-1])]
river_d = "M" + " L".join(f"{x} {y}" for x, y in pts)

camps = json.load(open(f"{repo}/public/data/stationed-locations.json"))["results"]
relief = json.load(open(f"{repo}/src/data/relief-centers.json"))
centers = relief["centers"]

DISTRICT_NE = {
    "Kathmandu": "काठमाडौँ", "Chitwan": "चितवन", "Nuwakot": "नुवाकोट", "Dhading": "धादिङ",
    "Rasuwa": "रसुवा", "Lalitpur": "ललितपुर", "Bhaktapur": "भक्तपुर",
}
CATEGORY = {
    "public_dropoff": ("Public drop-off", "सार्वजनिक सङ्कलन केन्द्र"),
    "coordinating_office": ("Coordinating office", "समन्वय कार्यालय"),
    "incoming_international_staging": ("Not a public walk-in", "सार्वजनिक रूपमा हिँडेर बुझाउने स्थान होइन"),
    "volunteer_dropoff": ("Citizen volunteer point (unofficial)", "नागरिक स्वयंसेवक स्थान (अनौपचारिक)"),
}

# place labels: (lon, lat, en, ne, dx, dy, anchor)
PLACES = [
    (85.378, 28.277, "Rasuwagadhi", "रसुवागढी", 12, -6, "start"),
    (85.3392, 28.1642, "Syabrubesi", "स्याफ्रुबेँसी", 14, 4, "start"),
    (85.2977, 28.1118, "Dhunche", "धुन्चे", 16, 22, "start"),
    (85.1505, 27.9139, "Bidur", "विदुर", -14, -10, "end"),
    (84.985, 27.84, "Galchhi", "गल्छी", 0, -16, "middle"),
    (85.324, 27.717, "Kathmandu", "काठमाडौँ", 36, 6, "start"),
    (84.434, 27.677, "Bharatpur", "भरतपुर", 16, -12, "start"),
]

svg = [f'<svg class="map" viewBox="0 0 {W} {H}" role="img" aria-labelledby="map-title">',
       '<title id="map-title">Trishuli river from the Tibet border to Chitwan, with relief camps and drop centres</title>',
       f'<path class="map-corridor" d="{river_d}"/>', f'<path class="map-river" d="{river_d}"/>']
for lon, lat, en, ne, dx, dy, anchor in PLACES:
    x, y = xy(lon, lat)
    svg.append(f'<text class="map-place" x="{x + dx}" y="{y + dy}" text-anchor="{anchor}">'
               f'<tspan lang="en">{en}</tspan><tspan lang="ne">{ne}</tspan></text>')
rx, ry = xy(85.215, 28.02)
svg.append(f'<text class="map-rivername" x="{rx - 16}" y="{ry - 4}" text-anchor="end">'
           '<tspan lang="en">Trishuli River</tspan><tspan lang="ne">त्रिशूली नदी</tspan></text>')
center_dots, camp_dots = [], []
for c in centers:
    if c.get("lat") is None:
        continue
    x, y = xy(c["lng"], c["lat"])
    center_dots.append(f'<circle class="dot dot-center" id="dot-{c["id"]}" cx="{x}" cy="{y}" r="5.5"><title>{c["name"]}</title></circle>')
for c in camps:
    lon, lat = c["centroid"]["coordinates"]
    x, y = xy(lon, lat)
    camp_dots.append(f'<circle class="dot dot-camp" id="dot-camp-{c["id"]}" cx="{x}" cy="{y}" r="6.5"><title>{c["title"]}</title></circle>')
svg += ['<g class="dots-centers">', *center_dots, '</g>', '<g class="dots-camps">', *camp_dots, '</g>']
# 20 km scale bar: 1 degree of latitude is about 111.2 km
bar = round(20 / 111.2 * K, 1)
svg.append(f'<g class="map-scale" transform="translate(24 {H - 28})"><path d="M0 0v6h{bar}v-6"/>'
           f'<text x="{bar / 2}" y="-4" text-anchor="middle"><tspan lang="en">20 km</tspan><tspan lang="ne">२० कि.मि.</tspan></text></g>')
svg.append("</svg>")

camp_list = "\n".join(
    f'<li><button type="button" data-dot="dot-camp-{c["id"]}">{pair(c["title"], c["title_ne"])}</button></li>' for c in camps)

center_items = []
for c in centers:
    cat_en, cat_ne = CATEGORY[c["category"]]
    hours = c.get("hours")
    hours_pair = pair(hours, hours.translate(NE_DIGITS).replace("hours", "घण्टा").replace("Sun–Fri", "आइत–शुक्र")) if hours else pair("Call ahead", "पहिले फोन गर्नुहोस्")
    on_map = f' data-dot="dot-{c["id"]}"' if c.get("lat") is not None else ""
    center_items.append(
        f'<li><button type="button"{on_map}><span class="pl-name">{pair(c["name"], c["name_np"])}</span>'
        f'<span class="pl-meta">{pair(c["district"], DISTRICT_NE[c["district"]])} · {pair(cat_en, cat_ne)} · {hours_pair}</span></button></li>')

html = open(template, encoding="utf-8").read()
html = html.replace("{{MAP}}", "\n".join(svg)).replace("{{CAMPS}}", camp_list).replace("{{CENTERS}}", "\n".join(center_items))
html = html.replace("{{CAMP_COUNT}}", str(len(camps))).replace("{{CENTER_COUNT}}", str(len(centers)))
html = html.replace("{{CAMP_COUNT_NE}}", str(len(camps)).translate(NE_DIGITS)).replace("{{CENTER_COUNT_NE}}", str(len(centers)).translate(NE_DIGITS))
html = re.sub(r"\[\[(.+?)\|\|(.+?)\]\]", lambda m: pair(m.group(1).strip(), m.group(2).strip()), html, flags=re.S)
assert "{{" not in html and "[[" not in html, "unfilled token"
open(out, "w", encoding="utf-8").write(html)
print(f"wrote {out}: {len(html)} bytes, map {W}x{H}, {len(camps)} camps, {len(centers)} centres")
