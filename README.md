# omerecinar.github.io

Ömer Emin Çınar'ın akademik web sitesi. Türkçe/İngilizce, derleme gerektirmeyen düz HTML + JavaScript.

## Yayına alma (bir kez)

1. GitHub'da **`omerecinar.github.io`** adında **public** bir depo oluştur (ad tam olarak bu olmalı).
2. Bu klasördeki her şeyi (gizli `.github` ve `.nojekyll` dahil) deponun köküne yükle:
   ```bash
   cd omerecinar.github.io
   git init && git add -A && git commit -m "İlk sürüm"
   git branch -M main
   git remote add origin https://github.com/omerecinar/omerecinar.github.io.git
   git push -u origin main
   ```
3. Depoda **Settings → Pages → Build and deployment → Source: Deploy from a branch**, Branch: `main` / `(root)`.
4. Birkaç dakika içinde site **https://omerecinar.github.io** adresinde açılır.
5. **Settings → Actions → General → Workflow permissions** altında *Read and write permissions* seçili olsun (otomatik güncelleme için).

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `data/content.js` | Tüm metinler: biyografi, görevler, öğrenim, projeler, ödüller, dersler, bağlantılar |
| `data/metrics.js` | WoS / Scopus / Scholar / ResearchGate sayıları (CV'den; elle güncellenir) |
| `data/scholar_citations.csv` | Google Scholar dışa aktarımı — **yayın listesinin asıl kaynağı** |
| `data/overrides.json` | Kategori, indeks (SCI-E, ESCI, Scopus, TR Dizin), ödül, not ve ORCID'de olmayan DOI'ler |
| `data/publications.js` | Otomatik üretilir, elle düzenleme |
| `tools/build_publications.py` | CSV + overrides + ORCID DOI'leri → `publications.js` |

## Yeni yayın ekleme

1. Google Scholar profilinde tüm yayınları seç → **Dışa aktar → CSV**.
2. İndirilen dosyayı `data/scholar_citations.csv` üzerine yaz.
3. Yeni yayının kategorisi otomatik tahmin edilir; doğru değilse ya da indeks/ödül bilgisi eklemek istiyorsan `data/overrides.json`'a bir satır ekle (anahtar = başlığın ilk kelimeleri).
4. Commit + push. GitHub Actions `publications.js`'i kendisi yeniden üretir. (Yerelde denemek için: `python3 tools/build_publications.py`.)

DOI önceliği: ORCID → `overrides.json`. ORCID'de olup CSV'de olmayan kayıtlar listeye eklenmez. Ayrıca her pazartesi ORCID'den yeni DOI'ler kontrol edilir.

## Fotoğraf

Fotoğrafı `assets/foto.jpg` olarak koy ve `data/content.js` içinde `photo: "assets/foto.jpg"` yaz. Boş bırakılırsa baş harfler gösterilir.
