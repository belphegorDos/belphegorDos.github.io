#!/usr/bin/env python3
"""
Turn a world-countries GeoJSON file into assets/data/countries.js for the game.

Usage:
    python3 tools/make_map_data.py ne_50m_admin_0_countries.geojson
    python3 tools/make_map_data.py ne_50m_admin_0_countries.geojson --out some/other/countries.js

What it does:
  * keeps only the properties the game needs to identify countries
  * rounds coordinates to 2 decimals (about 1 km) and drops repeated points
  * wraps the result as  window.WORLD_GEOJSON = {...};
    (a .js file rather than .json, because browsers block fetch() on file:// pages)

Needs only the Python 3 standard library.
"""
import argparse
import json
import os
import sys

KEEP = [
    "ISO_A2", "ISO_A2_EH", "ISO_A3", "ISO_A3_EH", "ADM0_A3",       # Natural Earth
    "NAME", "NAME_LONG", "ADMIN",
    "name", "iso_a2", "iso_a3",                                     # other common datasets
    "ISO3166-1-Alpha-2", "ISO3166-1-Alpha-3", "cca2", "cca3",
]


def round_ring(ring, nd=2):
    out = []
    for pt in ring:
        p = [round(pt[0], nd), round(pt[1], nd)]
        if not out or p != out[-1]:
            out.append(p)
    return out


def slim_geometry(g):
    if g["type"] == "Polygon":
        rings = [round_ring(r) for r in g["coordinates"]]
        rings = [r for r in rings if len(r) >= 4]
        return {"type": "Polygon", "coordinates": rings} if rings else None
    if g["type"] == "MultiPolygon":
        polys = []
        for poly in g["coordinates"]:
            rings = [round_ring(r) for r in poly]
            rings = [r for r in rings if len(r) >= 4]
            if rings:
                polys.append(rings)
        return {"type": "MultiPolygon", "coordinates": polys} if polys else None
    return None


def main():
    here = os.path.dirname(os.path.abspath(__file__))
    default_out = os.path.join(here, "..", "assets", "data", "countries.js")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("geojson", help="path to a world countries GeoJSON file")
    ap.add_argument("--out", default=default_out, help="where to write countries.js")
    args = ap.parse_args()

    with open(args.geojson, encoding="utf-8") as fh:
        data = json.load(fh)
    feats = data["features"] if isinstance(data, dict) else data

    out, skipped = [], 0
    for f in feats:
        g = f.get("geometry")
        slim = slim_geometry(g) if g else None
        if not slim:
            skipped += 1
            continue
        props = {k: f.get("properties", {}).get(k) for k in KEEP if k in f.get("properties", {})}
        item = {"type": "Feature", "properties": props, "geometry": slim}
        if "id" in f:
            item["id"] = f["id"]
        out.append(item)

    if not out:
        sys.exit("No polygon features found. Is this a countries GeoJSON file?")

    sample = out[0]["properties"]
    if not any(k in sample for k in ("ISO_A2", "ISO_A2_EH", "ISO_A3", "ADM0_A3", "iso_a2", "iso_a3", "cca2", "cca3", "name", "NAME", "ADMIN")) and "id" not in out[0]:
        print("Warning: features have no ISO code or name properties; the game may not match countries.")

    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    text = "window.WORLD_GEOJSON=" + json.dumps({"type": "FeatureCollection", "features": out},
                                                 separators=(",", ":"), ensure_ascii=False) + ";\n"
    with open(args.out, "w", encoding="utf-8") as fh:
        fh.write(text)
    print(f"Wrote {os.path.abspath(args.out)}")
    print(f"  {len(out)} features ({skipped} skipped), {len(text) / 1024 / 1024:.2f} MB")


if __name__ == "__main__":
    main()
