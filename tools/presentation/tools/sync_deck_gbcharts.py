#!/usr/bin/env python3
"""Génère public/presentation/js/gbcharts.js pour le deck de présentation.

La source de vérité de GBCharts est le dépôt gbcamera-design
(lib/gbcharts.js, module ESM). Le deck charge du JS classique : ce script
transforme le module ESM en IIFE affectant la globale GBCharts, au format
attendu par public/presentation/index.html :

    var GBCharts = (function () { ...fonctions...
                            return { histogram: histogram, ... };
                    })();

Sources, dans l'ordre :
  1. --src <chemin> (copie locale de lib/gbcharts.js)
  2. https://raw.githubusercontent.com/PierreBanwarth/gbcamera-design/main/lib/gbcharts.js

Usage :
  python tools/presentation/tools/sync_deck_gbcharts.py [--src chemin]
                                                        [--out chemin]
                                                        [--url url]

Python standard uniquement (urllib + re), donc utilisable tel quel dans la CI
(.github/workflows/sync-deck-palettes.yml) sans secret ni dépendance.
"""
import os
import re
import sys
import urllib.request

DEFAULT_URL = ("https://raw.githubusercontent.com/PierreBanwarth/"
               "gbcamera-design/main/lib/gbcharts.js")

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))  # repo website

# Ligne qui porte l'objet public du module ESM source.
EXPORT_RE = re.compile(r"^export const GBCharts = (\{.*?\});[ \t]*$",
                       re.M | re.S)

FONCTIONS = ("histogram", "hbars", "sparkline", "palbars")


def _arg(name, default=None):
    """Valeur après une option de la ligne de commande, ou default."""
    if name in sys.argv:
        i = sys.argv.index(name)
        if i + 1 < len(sys.argv):
            return sys.argv[i + 1]
    return default


OUT = _arg("--out") or os.path.join(ROOT, "public", "presentation",
                                     "js", "gbcharts.js")


def load_source():
    """Charge la source de vérité : --src si fourni, sinon l'URL distante."""
    path = _arg("--src")
    if path:
        with open(path, "r", encoding="utf-8") as fh:
            return fh.read()
    url = _arg("--url") or DEFAULT_URL
    with urllib.request.urlopen(url, timeout=60) as resp:
        return resp.read().decode("utf-8")


def build_js(src):
    """Construit le contenu de gbcharts.js au format du deck (JS classique)."""
    m = EXPORT_RE.search(src)
    if not m:
        sys.exit("Ligne « export const GBCharts = {...}; » introuvable "
                 "dans la source.")
    obj = m.group(1)
    body = src[:m.start()] + src[m.end():]
    body = body.replace("export function", "function")
    reste = re.search(r"^\s*export\b.*$", body, re.M)
    if reste:
        sys.exit("Export ESM inattendu dans la source : %r" % reste.group(0))
    for f in FONCTIONS:
        if "function %s(" % f not in body:
            sys.exit("Fonction %s absente de la source." % f)
    # Le corps passe à l'intérieur de l'IIFE : indentation +2 espaces.
    body = "\n".join(("  " + line) if line.strip() else line
                     for line in body.strip().split("\n"))
    lines = [
        "// GÉNÉRÉ par tools/presentation/tools/sync_deck_gbcharts.py depuis",
        "// %s" % DEFAULT_URL,
        "// Source de vérité : gbcamera-design/lib/gbcharts.js (module ESM).",
        "// Ne pas éditer à la main : relancer le script ou le workflow",
        "// .github/workflows/sync-deck-palettes.yml.",
        "var GBCharts = (function () {",
        body,
        "  return " + obj + ";",
        "})();",
    ]
    return "\n".join(lines) + "\n"


def main():
    source = _arg("--src")
    url = _arg("--url") or (source and "copie locale (%s)" % source) or DEFAULT_URL
    content = build_js(load_source())
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(content)
    print("Écrit %s (source : %s)" % (OUT, url))


if __name__ == "__main__":
    main()
