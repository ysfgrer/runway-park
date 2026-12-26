# Runway Park: devir notu

Bu dosya, projeye başka bir araçta (Codex, Claude Code) ya da başka bir bilgisayarda devam etmek için. Önce bunu, sonra [README.md](README.md) dosyasını oku.

## Kısaca

- Runway Park, Bursa Yunuseli'deki eski havaalanı için yapılmış peyzaj mezuniyet projesinin tarayıcıda oynanan üç boyutlu hali. Tasarım: Y. Emre Gürer.
- Canlı site: https://ysfgrer.github.io/runway-park/ ve sunum için QR sayfası `/qr.html`
- Three.js 0.188 ve Vite 8, düz JavaScript. Sunucu, veritabanı, hesap ve API anahtarı yok.
- Emre'ye Türkçe ve samimi yaz.

## Dallar

| Dal | İçerik |
|---|---|
| `source` | Kaynak kod. **Burada çalış.** |
| `main` | Yayındaki site. `tools/deploy.sh` yazar, elle değiştirme. GitHub Pages bu dalı yayınlıyor, silme ve adını değiştirme. |

## Başlamak

```bash
git clone -b source https://github.com/ysfgrer/runway-park.git
```

```bash
cd runway-park && npm install && npm run dev
```

Adres: http://localhost:5199. Node.js 20 veya üstü gerekir.

Yayınlamak için `gh auth login` ile `ysfgrer` hesabına bir kez giriş yap, sonra:

```bash
./tools/deploy.sh
```

Bu yalnızca siteyi günceller. Kaynağı ayrıca commit edip `source` dalına gönder.

## Emre'nin istekleri, bozma

- Plan çiziminden sapma, parka yeni bir şey ekleme. Ağaç, ışık ve insanları güzelleştirmek serbest.
- Paftalar yalnızca ana menüde. Parkın içinde pafta ya da çizim gösterme.
- Açılış filmi sonuna kadar oynar. "Filmi geç" düğmesi olduğu gibi kalır.
- Yürürken ve bisiklette birinci şahıs görüş. Arkadan kamera yalnızca basketbol, futsal ve raket oyunlarında.
- Etraf fazla aydınlık olmasın, görüntü sinematik ve gerçekçi olsun.
- Oyun takılmasın, bisiklet görüntüsü sağa sola sallanmasın.
- Kedi ve köpekler şimdilik olduğu gibi kalsın.
- Kalıcı sunucu ya da herhangi bir hesap gerekirse önce Emre'ye sor.
- Depo ve site herkese açık: öğrenci numarası, e-posta ve bilgisayardaki klasör yolları girmesin. `deploy.sh` sitedeki metinleri tarar ama resimlerin içini göremez.

## Nerede kaldık (26 Aralık 2026)

Yayında ve çalışıyor: park, 28 etkinlik, açılış filmi, tur, ana ekrana eklenen web uygulaması, çok oyunculu park, ana menüde yedi jüri paftası. Yarım kalan iş yok.

Denenmeyenler:

- Gerçek bir telefon. Telefon denemeleri tarayıcıda telefon boyutuyla yapıldı.
- Farklı internet bağlantılarındaki iki oyuncu. Bütün denemeler tek bilgisayardaydı.

Bilinen konular:

- Paftalardaki antette (6. pafta hariç) "TÜRKİYE" yerine "TÜRK·YE" yazıyor. Hata PDF'te. Düzeltilmiş PDF gelince README'deki "Project sheets" adımlarıyla değiştir.
- Oyuncuları üç ücretsiz aracı sunucu buluşturuyor (`src/net.js`), garantileri yok. 26 Aralık'ta shiftr.io 502 hatası verdi, öbür ikisi varken oyun sürer. İnsanlar birbirini görmezse önce bunlara bak.
- Saat ve hava her oyuncuda ayrı, ortak değil.

## Koda girerken

Dosyaların görevi README'nin "How it is built" bölümünde. Orada olmayanlar:

| Dosya | Görev |
|---|---|
| `src/net.js` | Bağlantı: aracı sunucular, doğrudan bağlantı, odalar |
| `src/mates.js` | Öbür oyuncuların görünüşü, birlikte yürüme, sözler |
| `src/sheets.js` | Ana menüdeki pafta görüntüleyici |
| `src/ui.js`, `src/player.js`, `src/input.js` | Arayüz, oyuncu ve kamera, tuşlar |
| `index.html` | Açılış filmi |
| `vite.config.js` | Çevrimdışı kopyayı (`sw.js`) derlemede üretir |

- Birim metre. X = çizimdeki x, Z = −y, Y yukarı. Açı 0 iken bakış +Z yönünde.
- Arayüz yazıları iki dilde: `T('English', 'Türkçe')`.
- Adrese `?dev` eklersen film açılmaz ve konsolda `G` ile her şeye ulaşırsın. `?q=0..3` görüntü kalitesi, `?lang=tr`, `?room=kelime` ayrı oda.
- **Canlı sitede denerken hep `?room=birkelime` kullan**, yoksa deneme oyuncuların gerçek ziyaretçilerin arasına girer.

Denemeler macOS'ta kurulu Google Chrome ile çalışır, önce `npm run dev` açık olmalı. Çoğu "geçti" demez, sayı ve resim üretir:

```bash
tools/test/run.sh sheets
```

```bash
tools/test/run.sh players see 2
```

## Depoda olmayanlar

Bunlar Emre'nin bilgisayarında duruyor. Oyunu çalıştırmak ve yayınlamak için **gerekmiyor**, yalnızca park verisini ya da paftaları baştan üretmek için gerekli:

- `Runway_Park_70_A0_1000.dxf`, `.dwg`, `.pdf` ve `Plan_500_Rain_gardens_240dpi.pdf`
- Jüri paftaları PDF'i (Jury III) ve filmin asıl dosyası (Holding Pattern v2)

Çizim değişirse, `work` boş bir klasör ve `kaynak` proje klasörü (içinde `6_Schedules/buildings.csv`) olmak üzere:

```bash
python tools/01_flatten_dxf.py plan.dxf work/flat1000.pkl
```

```bash
python tools/02_ground.py work public/data
```

```bash
python tools/03_objects.py work public/data kaynak
```

```bash
python tools/04_textures.py public/data
```

Ardından `tools/05_pack.sh` ve `python tools/07_compact.py`. 1:500 çiziminin DXF'i varsa 01 ile `work/flat500.pkl` olarak da çıkar: ağaç türleri oradan okunur. Bu zincir bu depodan baştan sona yeniden denenmedi, önce bir kopyada çalıştır.
