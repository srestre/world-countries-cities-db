#!/usr/bin/env python3
"""
build-postal-detail-co.py - builds /postal-codes-detail/CO.{json,csv}: one row
per Colombian postal code with what the official source says about it
(neighborhoods, veredas and the four boundaries), plus the department and
municipality with their DANE codes and the zone centroid.

Source: Servicios Postales Nacionales 4-72, "Códigos Postales Nacionales"
(https://www.datos.gov.co/Ordenamiento-Territorial/C-digos-Postales-Nacionales/ixig-z8b5),
CC BY-SA 4.0. Coordinates, municipality names and DANE codes come from
/postal-codes/CO.csv, so run build-postal.js first.

Usage (repo root, Python 3.8+, standard library only):
  python3 scripts/build-postal-detail-co.py

What it changes with respect to the source, and nothing else:
  - The source writes names in capitals and mostly without accents. Names are
    put in sentence-style capitals and accents are restored (see CURATED and
    learn_accents). No name is added, merged or removed.
  - Road abbreviations in the boundaries are spelled out (CL -> calle).
  - The source cuts the neighborhood and vereda lists at 255 characters. The
    last name of a cut list is dropped (it is incomplete) and the row is
    flagged with lists_truncated, so nobody takes a partial list for a full one.

The script stops if the official list and /postal-codes/CO.csv do not hold
exactly the same codes, or if a municipality code differs: a silent mismatch
would attach neighborhoods to the wrong code.
"""
import collections
import csv
import json
import re
import sys
import unicodedata
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
API = "https://www.datos.gov.co/resource/ixig-z8b5.json?$limit=10000&$order=codigo_postal"

FIELDS = ["postal_code", "department", "department_code", "municipality", "municipality_code", "zone_type",
          "neighborhoods", "veredas", "boundary_north", "boundary_south", "boundary_east", "boundary_west",
          "lists_truncated", "latitude", "longitude"]

# Department names with accents, keyed by the first two digits of the code
# (the DANE department code). The source writes them in capitals, unaccented.
DEPTOS = {
    "05": "Antioquia", "08": "Atlántico", "11": "Bogotá D.C.", "13": "Bolívar", "15": "Boyacá",
    "17": "Caldas", "18": "Caquetá", "19": "Cauca", "20": "Cesar", "23": "Córdoba",
    "25": "Cundinamarca", "27": "Chocó", "41": "Huila", "44": "La Guajira", "47": "Magdalena",
    "50": "Meta", "52": "Nariño", "54": "Norte de Santander", "63": "Quindío", "66": "Risaralda",
    "68": "Santander", "70": "Sucre", "73": "Tolima", "76": "Valle del Cauca", "81": "Arauca",
    "85": "Casanare", "86": "Putumayo", "88": "San Andrés y Providencia", "91": "Amazonas",
    "94": "Guainía", "95": "Guaviare", "97": "Vaupés", "99": "Vichada",
}
# Municipalities the source writes without their accent (official DANE name).
MUNICIPIOS = {
    "Abrego": "Ábrego", "Anza": "Anzá", "Bojaya": "Bojayá", "Caqueza": "Cáqueza", "Caruru": "Carurú", "Chameza": "Chámeza",
    "Coloso": "Colosó", "Consaca": "Consacá", "Entrerrios": "Entrerríos", "Gachala": "Gachalá", "Gambita": "Gámbita",
    "Guayabal de Siquima": "Guayabal de Síquima", "Iquira": "Íquira", "Norosi": "Norosí", "Tuchin": "Tuchín", "Umbita": "Úmbita",
    "San Pedro de Uraba": "San Pedro de Urabá", "Villa de San Diego de Ubate": "Villa de San Diego de Ubaté",
    "San José De Ure": "San José de Uré", "Campo de La Cruz": "Campo de la Cruz",
}
MINUS = {"de", "del", "la", "las", "los", "el", "y", "en", "e", "a"}


def plain(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")


def norm(s):
    return re.sub(r"[^a-z0-9]+", "-", plain(s).lower()).strip("-")


def code_of(v):
    # The API returns the postal code as a number with a thousands point and
    # without trailing zeros: "153.42" is 153420 and "50.001" is 050001.
    a, _, b = v.partition(".")
    return (a + b.ljust(3, "0")).zfill(6)


def title(s):
    out = []
    for i, w in enumerate(re.sub(r"\s+", " ", s).strip().split(" ")):
        lw = w.lower()
        if i and lw in MINUS:
            out.append(lw)
        elif re.fullmatch(r"[IVX]+", w.upper()) or re.search(r"\d", w):
            out.append(w.upper() if re.fullmatch(r"[IVX]+", w.upper()) else w)
        elif w.isupper() or w.islower() or re.search(r"[A-ZÑ]{2}", w):  # also "CHigaguta", "LLano"
            out.append(w.capitalize())
        else:
            out.append(w)
    # Capital also after a hyphen or a parenthesis: "Villa del Prado - El Guabito".
    return re.sub(r"(- |\()([a-zñáéíóú])", lambda m: m.group(1) + m.group(2).upper(), " ".join(out))


# Words checked by hand: they win over what learn_accents finds. The list also
# holds words the source accents wrongly ("Ríoblanco", "Lebríja", "Itagüi").
CURATED = {}
for _w in """agustín álamos alcázar alegría andrés ángel ángeles aragón azúcar bárbara balcón batán belén bélgica berlín
bolívar boquerón boyacá caimán cajón callejón capellanía carbón ciénaga colón concepción corazón córdoba cristóbal darién edén
eliécer estación fátima flórez fría frío fundación gaitán garcía gómez higuerón ilusión indígena inés invasión jardín jazmín
jerónimo joaquín jordán josé julián junín kilómetro lázaro limón lópez lucía maría martín martínez mesón méndez mojón montaña
nicolás océano pacífico opón orquídeas pabellón paraíso páramo pérez playón potosí páez protección purísima quebradón ramírez
ranchería rincón rocío rodríguez rubí samán sánchez simón sinaí sonsón tablón tomás trébol túnel unión usaquén vélez villamaría
volcán zanjón área áreas líbano narváez fernández chávez ramón valentín márquez vásquez meléndez alcaraván inspección águila río
vía ríos medellín bogotá itagüí lebrija rioblanco ubaque falan ruiz tibirita carmen luis virgen perdiz solo quipile estambul
canaán guzmán perú panamá baudó gámeza miraflores""".split():
    CURATED[plain(_w)] = _w

ACCENTS = {}


def learn_accents(texts):
    """Learn which words carry an accent from the official texts themselves.

    The source mixes "Medellín" and "Medellin". A word is corrected only when
    its accented form appears at least twice as often as the unaccented one."""
    count = collections.Counter(w for t in texts for w in re.findall(r"[^\W\d_]{4,}", t.lower()))
    for w, n in count.items():
        p = plain(w)
        if w != p and n >= 2 * count.get(p, 0) and n > count.get(ACCENTS.get(p, ""), 0):
            ACCENTS[p] = w


def fix(s):
    def one(m):
        w = m.group(0)
        a = CURATED.get(plain(w.lower())) or (ACCENTS.get(w.lower()) if len(w) > 3 else None)
        return w if not a or w.isupper() else (a.capitalize() if w[0].isupper() else a)
    return re.sub(r"[^\W\d_]{3,}", one, s)


def names(raw):
    """List of neighborhoods or veredas, and whether the source cut it (255-character field)."""
    raw = raw or ""
    if not raw or "Sin Informacion" in raw:
        return [], False
    cut = len(raw) >= 254
    # The separator is "X- Y". "A - B" (space before the hyphen) is one name.
    parts = [p.strip(" -") for p in re.split(r"(?<!\s)-\s+", raw)]
    if cut:
        parts = parts[:-1]
    seen, out = set(), []
    for p in parts:
        k = norm(p)
        if k and k not in seen:
            seen.add(k)
            out.append(fix(title(p)))
    return out, cut


ABBR = [
    (r"\bLIM(ITE|\.)?\s*URB(ANO|\.)?\b", "límite urbano"), (r"\bLÍMITE URBANO\b", "límite urbano"),
    (r"\b(M|MPIO)\.\s*", "municipio de "), (r"\bMUNI?CI?PIO\s+(DE\s+)?", "municipio de "),
    (r"\bR\.\s*MED\.?", "río Medellín"), (r"\bRIO\s+", "río "), (r"\bR\.\s*", "río "),
    (r"\bQUEBRADA\s+", "quebrada "), (r"\bVEREDA\s+", "vereda "),
    (r"\bAC\b", "avenida calle"), (r"\bAK\b", "avenida carrera"), (r"\bAU\b", "autopista"),
    (r"\bAV\b\.?", "avenida"), (r"\bCL\b", "calle"), (r"\bKR\b", "carrera"),
    (r"\bDG\b", "diagonal"), (r"\bTV\b", "transversal"),
]


def limit(s):
    s = re.sub(r"\s+", " ", (s or "").strip())
    if not s or "SIN INFORMACION" in s.upper():
        return ""
    s = re.sub(r"\bM[-.]\s*", "M. ", s.upper())
    s = re.sub(r"\s*-\s+", ", ", s)  # the source uses "- " as a comma: "CL 98- 97A Y 96"
    s = re.sub(r"\s*\(PERMA[^)]*\)?", "", s)  # "permanent stream" remark, sometimes cut
    # Values that say nothing: "RIO", "RIO (PERMANENTE)", "CL 0".
    if re.fullmatch(r"(RIO|RÍO|CAÑO|QUEBRADA)|((CL|KR)\s*)?0", s.strip()):
        return ""
    for pat, rep in ABBR:
        s = re.sub(pat, rep, s)
    s = " ".join(w if not w.isupper() or re.search(r"\d", w) or len(w) == 1 and w != "Y"
                 else (w.lower() if w.lower() in ("de", "del", "y", "e") else "-".join(x.capitalize() for x in w.split("-"))) for w in s.split(" "))
    s = re.sub(r"\s+", " ", s).strip(" -,")
    if not s:
        return ""
    s = fix(s)
    return s[0].upper() + s[1:]


def read_csv(cc):
    with open(ROOT / "postal-codes" / f"{cc}.csv", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def build():
    with urllib.request.urlopen(API, timeout=120) as r:
        official = {code_of(x["codigo_postal"]): x for x in json.load(r)}
    ours = {r["postal_code"]: r for r in read_csv("CO")}
    if set(official) != set(ours):
        sys.exit(f"Codes do not match: {len(set(official) ^ set(ours))} differences between 4-72 and /postal-codes/CO.csv")
    # The accent vocabulary is learned from the official texts plus the place
    # names of Colombia and Ecuador in this repo (same Spanish toponymy; the
    # Ecuador list adds evidence for words that are rare in Colombia).
    learn_accents([r["admin2"] for r in ours.values()] + [r["admin1"] + " " + r["admin2"] for r in read_csv("EC")]
                  + [o.get(k) or "" for o in official.values() for k in ("barrios_contenidos_en_el", "veredas_contenidas_en_el",
                                                                 "limite_norte", "limite_sur", "limite_este", "limite_oeste")])
    rows = []
    for code in sorted(ours):
        o, r = official[code], ours[code]
        dane = o["codigo_municipio"].zfill(5)
        if dane != r["admin2_code"]:
            sys.exit(f"Municipality code differs for {code}: {dane} in 4-72, {r['admin2_code']} in /postal-codes/CO.csv")
        muni = "Bogotá D.C." if dane == "11001" else fix(re.sub(r"\s+", " ", r["admin2"]).strip())
        muni = "Chimá" if dane == "23168" else MUNICIPIOS.get(muni, muni)  # Chima (Santander) has no accent
        barrios, cut_b = names(o.get("barrios_contenidos_en_el"))
        veredas, cut_v = names(o.get("veredas_contenidas_en_el"))
        lims = [limit(o.get(f"limite_{k}")) for k in ("norte", "sur", "este", "oeste")]
        rows.append({
            "postal_code": code, "department": DEPTOS[code[:2]], "department_code": code[:2],
            "municipality": muni, "municipality_code": dane, "zone_type": o["tipo"],
            "neighborhoods": barrios, "veredas": veredas,
            "boundary_north": lims[0] or None, "boundary_south": lims[1] or None,
            "boundary_east": lims[2] or None, "boundary_west": lims[3] or None,
            "lists_truncated": bool(cut_b or cut_v),
            "latitude": float(r["latitude"]), "longitude": float(r["longitude"]),
        })
    return rows


def write(rows):
    out = ROOT / "postal-codes-detail"
    out.mkdir(parents=True, exist_ok=True)
    (out / "CO.json").write_text(json.dumps(rows, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    with open(out / "CO.csv", "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(FIELDS)
        for r in rows:
            # Lists are joined with "; " in the CSV. No name carries a comma today, but the
            # boundaries do, and a semicolon keeps the list unambiguous if one ever does.
            w.writerow(["; ".join(r[k]) if isinstance(r[k], list) else
                        ("true" if r[k] is True else "false" if r[k] is False else "" if r[k] is None else r[k])
                        for k in FIELDS])


def stamp_data_info(records):
    """Record date and total in metadata/data-info.json (same layout as scripts/lib/data-info.js)."""
    path = ROOT / "metadata" / "data-info.json"
    info = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    info["postal_codes_detail_co"] = {
        "source": "Servicios Postales Nacionales 4-72 (datos.gov.co)",
        "license": "CC-BY-SA-4.0",
        "records": records,
        "updated": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
    }
    path.write_text(json.dumps(dict(sorted(info.items())), ensure_ascii=False, separators=(",", ":")), encoding="utf-8")


if __name__ == "__main__":
    table = build()
    write(table)
    stamp_data_info(len(table))
    print(f"wrote {len(table)} Colombian postal codes to postal-codes-detail/CO.json and CO.csv "
          f"({sum(1 for r in table if r['lists_truncated'])} with lists cut by the source)")
