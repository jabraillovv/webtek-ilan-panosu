# Staj ve İş İlanı Panosu

ISE201 Web Teknolojileri dersi dönem ödevi · Sakarya Üniversitesi · 2026-2027 Güz

- **Ad Soyad:** Mansur Zhabrailov
- **Site (GitHub Pages):** https://jabraillovv.github.io/webtek-ilan-panosu/
- **Depo:** https://github.com/jabraillovv/webtek-ilan-panosu

Bölüme gelen staj ve iş ilanlarını tek sayfada gösteren bir site. İlanlar alana göre süzülebiliyor,
pozisyon ya da firma adına göre aranabiliyor, ilgilenilen ilanlar "Başvuracaklarım" listesine
eklenebiliyor ve sayfadaki formdan başvuru bırakılabiliyor. Sunucu tarafı yok; yalnızca HTML, CSS ve
JavaScript kullanıldı.

## Dosyalar

| Dosya | Görevi |
| --- | --- |
| `index.html` | Sayfanın anlamsal iskeleti, süzgeç/arama denetimleri ve başvuru formu |
| `stil.css` | CSS değişkenleriyle renk teması (ton 215) ve duyarlı ızgara |
| `app.js` | İlanları süzer, kartları üretir, Başvuracaklarım listesini yönetir (ES modülü) |
| `veri.js` | `ilanlariGetir` fonksiyonu: `fetch` ile ilanları getirir (ES modülü) |
| `form.js` | Başvuru formunu sayfa yenilenmeden "gönderir" |
| `ilanlar.json` | 10 hayali ilan |

## Adımlar

- **Adım 0 — Depo ve yayın:** `webtek-ilan-panosu` adlı herkese açık depoyu açtım, yalnızca başlık taşıyan
  bir `index.html` koydum ve GitHub Pages'i `main` dalı, `/ (root)` dizininden yayınlayacak şekilde ayarladım.
- **Adım 1 — Anlamsal iskelet:** Sayfayı `header`, `nav`, `main`, iki `section` ve `footer` ile kurdum.
  Menüdeki bağlantılar `#ilanlar-bolumu` ve `#basvuru-bolumu` bölümlerine gidiyor.
- **Adım 2 — Başvuru formu:** `#basvuru` formuna zorunlu alanları ekledim. Telefon için
  `pattern="05[0-9]{9}"` ve açıklayıcı bir `title` kullandım; e-posta ve bağlantı için `type="email"` ve
  `type="url"`. `form.js` gönderimi `preventDefault()` ile durduruyor, "Başvurunuz alındı." yazıp formu temizliyor.
- **Adım 3 — Tema:** `stil.css` dosyasında `:root` üzerinde `--ton: 215` tanımladım ve `--ana` rengini
  `hsl(var(--ton) 60% 35%)` ile ürettim. Açık ve koyu tonlar da aynı `--ton` değerinden türüyor.
- **Adım 4 — Duyarlı ızgara:** `#ilanlar` listesine `grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))`
  verdim. 375 px'te tek sütun, 768 px'te iki, 1200 px'te üç sütun oluyor; `@media` gerekmedi.
- **Adım 5 — İlanları veriden üretmek:** `app.js` içindeki iki boşluğu doldurdum: yanıt `ok` değilse durum
  koduyla hata fırlatılıyor, gövde `await yanit.json()` ile okunuyor. `ilanlar.json` dosyasına id'si 9 ve 10
  olan iki hayali ilan ekledim.
- **Adım 6 — Süzgeç ve arama:** `#alan` seçim kutusu ve `#arama` kutusu birlikte çalışan `suz()` fonksiyonunu
  çağırıyor. Arama `toLocaleLowerCase("tr")` ile büyük/küçük harfe duyarsız; sonuç yoksa `#durum` "bos" oluyor.
- **Adım 7 — Başvuracaklarım:** Her kartta `.basvur` düğmesi var. Liste `localStorage`'da `basvuracaklarim`
  anahtarıyla id dizisi olarak (`[2,7]`) saklanıyor. `#ilanlar` üzerinde tek dinleyici (olay delegasyonu)
  kullandım; `dataset` ile gelen metni `Number(...)` ile sayıya çeviriyorum. `#liste-sayisi` sayacı gösteriyor.
- **Adım 8 — Modüller:** Veriyi getiren kodu `veri.js` dosyasındaki `ilanlariGetir` fonksiyonuna taşıdım
  (`export`), `app.js` onu `import { ilanlariGetir } from "./veri.js"` ile alıyor. Betik etiketi artık
  `<script type="module" src="app.js">`.

## Yapay zekâ kullanımı

Bu ödevde Anthropic'in **Claude** yapay zekâ aracını kullandım:

- Ödev belgesindeki adımlara göre `index.html`, `stil.css`, `form.js`, `veri.js` dosyalarının ve `app.js`
  eklemelerinin (boşlukların doldurulması, süzgeç/arama, Başvuracaklarım listesi) ilk sürümünü araç yazdı.
- 9 ve 10 numaralı hayali ilanların metinlerini ve bu README'nin taslağını araç hazırladı.
- Araç, sayfayı yerel bir sunucuda açıp süzgeç, arama, liste, form doğrulaması ve 375/1200 px
  görünümlerini test etti.

Kodu kendim okuyup her satırın ne yaptığını öğrendim; ödev belgesindeki kurallara (dosya adları, id'ler,
`localStorage` anahtarı) uyduğunu kontrol ettim. Sorumluluk bana aittir.

## Yerelde çalıştırma

Sayfa `fetch` ve ES modülleri kullandığı için `file://` ile açılmaz. VS Code'da **Live Server** ile ya da
terminalde proje klasöründe şu komutla açın:

```bash
python3 -m http.server 5500
```

Ardından tarayıcıda `http://localhost:5500/` adresine gidin.
