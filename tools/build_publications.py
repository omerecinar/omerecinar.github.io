#!/usr/bin/env python3
"""Yayın listesini üretir: data/publications.js

Kaynaklar (öncelik sırasıyla):
  1. data/scholar_citations.csv  -> Google Scholar dışa aktarımı. Yayın listesinin ASIL kaynağı.
  2. data/overrides.json         -> Kategori, CV'deki indeks bilgisi (SCI-E, ESCI, Scopus, TR Dizin), ödüller, notlar.
  4. OpenAlex (api.openalex.org) -> Yayın başına atıf sayısı; ana sayfadaki "Seçilmiş yayınlar" atıf almış
                                    (tez olmayan) yayınlardan oluşur. overrides.json'da "selected": true/false ile elle de belirlenebilir.
  3. ORCID (pub.orcid.org)       -> Yalnızca DOI sağlar. ORCID'de olup CSV'de olmayan yayın listeye EKLENMEZ,
                                    sadece raporlanır.

Kullanım:
  python3 tools/build_publications.py            # ORCID'den DOI çekerek
  python3 tools/build_publications.py --offline  # ORCID'e bağlanmadan (overrides.json'daki DOI'lerle)

Yeni yayın eklemek için: Scholar'dan CSV'yi yeniden dışa aktar, data/scholar_citations.csv üzerine yaz,
gerekirse overrides.json'a kategori/indeks satırı ekle ve betiği çalıştır.
"""
import csv, json, re, sys, unicodedata, urllib.request, datetime, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
ORCID = "0000-0002-4422-4482"
OWNER_SURNAME = "cinar"
OWNER_DISPLAY = "Ö. E. Çınar"

TR_FOLD = str.maketrans("çğıöşüÇĞİÖŞÜâîû", "cgiosuCGIOSUaiu")


def norm(s):
    s = (s or "").translate(TR_FOLD)
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "", s.lower())


def format_authors(raw, fixes=None):
    fixes = fixes or {}
    out = []
    for part in [p.strip() for p in (raw or "").split(";") if p.strip()]:
        if "," in part:
            last, first = [x.strip() for x in part.split(",", 1)]
        else:
            bits = part.split()
            last, first = bits[-1], " ".join(bits[:-1])
        if norm(last) == OWNER_SURNAME:
            out.append({"name": OWNER_DISPLAY, "me": True})
            continue
        last = fixes.get(last, last)
        initials = " ".join(w[0] + "." for w in re.split(r"[\s\-]+", first) if w)
        out.append({"name": f"{initials} {last}".strip(), "me": False})
    return out


def guess_category(row):
    """Overrides'ta kategori yoksa CSV alanlarından tahmin."""
    pub, publisher = row["Publication"], row["Publisher"]
    if "studentTheses" in pub or (not pub and re.search(r"Üniversitesi|University", publisher)):
        return "thesis"
    if not pub and not publisher:
        return "book"
    if re.search(r"Conference|Congress|Symposium|Proceedings|Kongres|Sempozyum|Konferans", pub, re.I):
        national = re.search(r"Kongresi|Sempozyumu", pub) and not re.search(r"Uluslararası|International", pub)
        return "conf_natl" if national else "conf_intl"
    if re.search(r"Dergisi|Üniversitesi", pub):
        return "journal_natl"
    return "journal_intl"


def fetch_orcid():
    url = f"https://pub.orcid.org/v3.0/{ORCID}/works"
    req = urllib.request.Request(url, headers={"Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        data = json.load(r)
    works = {}
    for g in data.get("group", []):
        for s in g.get("work-summary", []):
            title = (s.get("title") or {}).get("title", {}).get("value", "")
            ids = (s.get("external-ids") or {}).get("external-id", [])
            doi = next((e["external-id-value"] for e in ids if e["external-id-type"] == "doi"), None)
            if doi and norm(title) not in works:
                works[norm(title)] = doi
    return works


def fetch_citations(doi):
    url = "https://api.openalex.org/works/doi:" + doi + "?select=cited_by_count&mailto=omeremincinar@gmail.com"
    with urllib.request.urlopen(url, timeout=30) as r:
        return json.load(r).get("cited_by_count")


def main():
    offline = "--offline" in sys.argv
    overrides = json.loads((ROOT / "data/overrides.json").read_text(encoding="utf-8"))
    name_fixes = overrides.get("_yazar_adlari", {})
    overrides = {norm(k): v for k, v in overrides.items() if not k.startswith("_")}

    orcid = {}
    if not offline:
        try:
            orcid = fetch_orcid()
            print(f"ORCID: {len(orcid)} DOI alındı")
        except Exception as e:  # DOI'leri kaybetmemek için dosyaya dokunmadan çık
            sys.exit(f"HATA: ORCID'e ulaşılamadı ({e}). Dosya değiştirilmedi. Bağlantısız üretmek için --offline kullan.")

    with open(ROOT / "data/scholar_citations.csv", encoding="utf-8-sig", newline="") as f:
        rows = [r for r in csv.DictReader(f) if (r.get("Title") or "").strip()]

    items, used_orcid = [], set()
    for i, r in enumerate(rows):
        r = {k: (v or "").strip() for k, v in r.items()}
        key = norm(r["Title"])
        ov = next((v for k, v in overrides.items() if key.startswith(k)), {})

        doi, doi_src = None, None
        okey = next((k for k in orcid if k[:60] == key[:60]), None)
        if okey:
            doi, doi_src = orcid[okey].lower(), "orcid"
            used_orcid.add(okey)
        elif ov.get("doi"):
            doi, doi_src = ov["doi"].lower(), "cv"

        url = r["Publication"] if r["Publication"].startswith("http") else ov.get("url")
        venue = ov.get("venue") or ("" if r["Publication"].startswith("http") else r["Publication"])
        items.append({
            "id": f"p{i+1}",
            "title": r["Title"],
            "authors": format_authors(r["Authors"], name_fixes),
            "venue": venue,
            "event": ov.get("event"),
            "volume": r["Volume"], "number": r["Number"], "pages": r["Pages"],
            "year": int(r["Year"]) if r["Year"].isdigit() else None,
            "publisher": ov.get("publisher") or r["Publisher"],
            "category": ov.get("category") or guess_category(r),
            "doi": doi, "doiSource": doi_src,
            "url": url,
            "isbn": ov.get("isbn"),
            "index": ov.get("index", []),
            "award": ov.get("award"),
            "thesis": ov.get("thesis"),
            "note": ov.get("note"),
            "citations": None,
            "selected": ov.get("selected"),
            "selectedOrder": ov.get("selectedOrder"),
            "listOrder": ov.get("listOrder"),
        })

    items.sort(key=lambda p: (-(p["year"] or 0), p["listOrder"] if p["listOrder"] is not None else 1, p["title"]))
    out = ROOT / "data/publications.js"
    old_cites = {}
    if out.exists():
        try:
            o = out.read_text(encoding="utf-8"); o = json.loads(o[o.index("{"):o.rindex(";")])
            old_cites = {p["title"]: p.get("citations") for p in o.get("items", [])}
        except Exception:
            pass
    for p in items:
        p["citations"] = old_cites.get(p["title"])
        if p["doi"] and not offline:
            try:
                p["citations"] = fetch_citations(p["doi"])
            except Exception as e:
                print(f"UYARI: OpenAlex atıf alınamadı ({p['doi']}): {e}")
    generated = datetime.date.today().isoformat()
    if out.exists():  # içerik değişmediyse tarihi de değiştirme (gereksiz commit olmasın)
        try:
            old = out.read_text(encoding="utf-8")
            old = json.loads(old[old.index("{"):old.rindex(";")])
            if old.get("items") == items:
                generated = old.get("generated", generated)
        except Exception:
            pass
    payload = {
        "generated": generated,
        "sources": {"list": "Google Scholar CSV", "doi": f"ORCID {ORCID}" + (" (çevrimdışı)" if not orcid else "")},
        "items": items,
    }
    js = ("/* OTOMATİK ÜRETİLDİ – elle düzenleme. Değişiklik için data/scholar_citations.csv ve data/overrides.json\n"
          "   dosyalarını düzenleyip `python3 tools/build_publications.py` çalıştır. */\n"
          "window.PUBLICATIONS = " + json.dumps(payload, ensure_ascii=False, indent=1) + ";\n")
    (ROOT / "data/publications.js").write_text(js, encoding="utf-8")

    cats = {}
    for p in items:
        cats[p["category"]] = cats.get(p["category"], 0) + 1
    print(f"{len(items)} yayın yazıldı: {cats}")
    sel = [p for p in items if p["category"] != "thesis" and (p["selected"] if p["selected"] is not None else (p["citations"] or 0) > 0)]
    print(f"Seçilmiş yayınlar ({len(sel)}):", *[f'{p["year"]} [{p["citations"]} atıf] {p["title"][:60]}' for p in sel], sep="\n  - ")
    missing = [p["title"][:70] for p in items if not p["doi"] and p["category"] not in ("thesis", "book")]
    if missing:
        print("DOI'si olmayanlar:", *missing, sep="\n  - ")
    extra = [k for k in orcid if k not in used_orcid]
    if extra:
        print(f"Bilgi: ORCID'de olup CSV ile eşleşmeyen {len(extra)} kayıt (listeye eklenmedi).")


if __name__ == "__main__":
    main()
