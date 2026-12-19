#!/usr/bin/env python3
"""Genere public/presentation/js/palettes.js pour le deck de presentation.

La source de verite des palettes est le depot gbcamera-design
(palettes/palettes.json, wrapper {"palettes": [{shortName, name, palette,
origin}]}). Ce script produit un fichier JS au format attendu par
public/presentation/index.html :

    var PALS = [
      { n:"bw", name:"Black & White", c:["#ffffff","#aaaaaa","#555555","#000000"] },
      ...
    ];

Sources, dans l'ordre :
  1. --json <chemin> (copie locale de palettes.json)
  2. https://raw.githubusercontent.com/PierreBanwarth/gbcamera-design/main/palettes/palettes.json

Usage :
  python tools/presentation/tools/sync_deck_palettes.py [--json chemin]
                                                        [--out chemin]
                                                        [--url url]

Python standard uniquement (urllib), donc utilisable tel quel dans la CI
(.github/workflows/sync-deck-palettes.yml) sans secret ni dependance.
"""
import json
import os
import sys
import urllib.request

DEFAULT_URL = ("https://raw.githubusercontent.com/PierreBanwarth/"
               "gbcamera-design/main/palettes/palettes.json")

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))  # repo website


def _arg(name, default=None):
    """Valeur apres une option de la ligne de commande, ou default."""
    if name in sys.argv:
        i = sys.argv.index(name)
        if i + 1 < len(sys.argv):
            return sys.argv[i + 1]
    return default


OUT = _arg("--out") or os.path.join(ROOT, "public", "presentation",
                                     "js", "palettes.js")


def load_palettes():
    """Charge la source de verite : --json si fourni, sinon l'URL distante."""
    path = _arg("--json")
    if path:
        with open(path, "r", encoding="utf-8") as fh:
            return json.load(fh)["palettes"]
    url = _arg("--url") or DEFAULT_URL
    with urllib.request.urlopen(url, timeout=60) as resp:
        return json.loads(resp.read().decode("utf-8"))["palettes"]


def normalize_hex(value):
    """Valide et normalise une couleur en #rrggbb minuscules."""
    v = value.strip().lower()
    if len(v) == 4 and v.startswith("#"):
        v = "#" + v[1] * 2 + v[2] * 2 + v[3] * 2
    if len(v) != 7 or not v.startswith("#"):
        raise ValueError("couleur invalide : %r" % value)
    int(v[1:], 16)  # leve une exception si non hexa
    return v


def build_js(pals, url):
    """Construit le contenu de palettes.js au format du deck."""
    lines = [
        "// GÉNÉRÉ par tools/presentation/tools/sync_deck_palettes.py depuis",
        "// %s" % url,
        "// (%d palettes). Ne pas éditer à la main : relancer le script ou le" % len(pals),
        "// workflow .github/workflows/sync-deck-palettes.yml.",
        "var PALS = [",
    ]
    for p in pals:
        cols = [normalize_hex(c) for c in p["palette"]]
        if len(cols) != 4:
            raise ValueError("palette %r : %d couleurs, 4 attendues"
                             % (p.get("shortName"), len(cols)))
        lines.append('  { n:%s, name:%s, c:[%s] },'
                     % (json.dumps(p["shortName"]),
                        json.dumps(p["name"], ensure_ascii=False),
                        ",".join('"%s"' % c for c in cols)))
    lines.append("];")
    return "\n".join(lines) + "\n"


def main():
    url = _arg("--url") or (_arg("--json") and "copie locale") or DEFAULT_URL
    pals = load_palettes()
    if not pals:
        sys.exit("Aucune palette dans la source.")
    seen = set()
    for p in pals:
        if not p.get("shortName") or not p.get("name"):
            sys.exit("Palette sans shortName/name : %r" % p)
        if p["shortName"] in seen:
            sys.exit("shortName dupliqué : %r" % p["shortName"])
        seen.add(p["shortName"])
    content = build_js(pals, url)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(content)
    print("Écrit %s (%d palettes, source : %s)" % (OUT, len(pals), url))


if __name__ == "__main__":
    main()
