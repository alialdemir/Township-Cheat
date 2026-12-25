# GlobalVars.xml

- **Kaynak (oyun):** `~/Library/Containers/com.playrix.township-mac/Data/Library/Write/GlobalVars.xml`
- **Bu klasördeki kopya:** `GlobalVars.original.xml` (orijinal, şifreli/ikili format)

## Dosya formatı / şifreleme

Bu dosya `GameInfo.xml` / `LocalInfo.xml`'den farklı bir formatta.

- Başlık (magic): `PLXE` (`50 4C 58 45`)
- Sürüm/flag benzeri alanlar: dosya başında `01 00 01 00` görünüyor.
- İçerik: ikili (binary) görünümlü; düz XML veya okunabilir metin değil.
- Bu repodaki `ts_codec.py` (`0x79` + LZ4/zlib) bu dosyayı çözmüyor (`0x79 bekleniyordu, 0x50 geldi`).

Bu çalışma ortamında `GlobalVars.xml` için çalışan bir PLXE çözücü bulunamadı; bu yüzden şifresiz (decode edilmiş) bir kopya üretilemedi. Dosyanın orijinali `docs/GlobalVars.original.xml` olarak kopyalandı.

> Eğer elinde bu formatı çözen bir araç/anahtar varsa, çözülen çıktıyı `docs/GlobalVars.decoded.xml` (veya uygun uzantı) adıyla eklemek mantıklı olur.

## Ne işe yarar? (genel)

Township/macOS kayıt yapısında `GlobalVars.xml` genellikle oyun istemcisinin **global/yerel ayarları ve önbellek değişkenleri** için kullanılır (oyun ilerlemesinin ana kaydı değil). Tipik olarak şunlar bu tür dosyalarda bulunur:

- Uygulama/istemci ayarları (ses, müzik, grafik/performans tercihleri)
- Dil/bölge veya istemci tarafı tercihleri
- Son oturum / pencere / istemci durumu
- Bildirim, izin, tanıtım (prompt) gösterildi mi gibi yerel bayraklar
- A/B test / yerel feature flag önbelleği (bazı sürümlerde)

Bu maddeler formatın genel kullanımına göredir; bu dosyanın içeriği decode edilmeden alan adları kesin olarak doğrulanamadı.

## Para / nüfus için önemli mi?

Hayır — para, nüfus, seviye gibi asıl oynanış değerleri için hedef dosya bu değil.

Düzenlenecek asıl dosya: `GameInfo.xml` (`Global/Var`):
- `money` = altın
- `moneyCash` = T-cash (yeşil para) (`GHash` ile birlikte)
- `levelup` / `experience` = seviye / XP
- `residents` / `maxResidents` = nüfus

Bkz. `docs/GameInfo.md`.
