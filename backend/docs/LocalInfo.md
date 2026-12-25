# LocalInfo.xml

- **Kaynak (oyun):** `~/Library/Containers/com.playrix.township-mac/Data/Documents/LocalInfo.xml`
- **Bu klasördeki kopya:** `LocalInfo.decoded.xml` (şifresi çözülmüş okunabilir XML)

## Dosya formatı / şifreleme

Bu dosya da düz XML değil; `0x79` sarmalayıcısı ile korunuyor.

- Dış katman: `0x79` özel XOR/seed sarmalayıcı (`ts_codec.decode_0x79`).
- İçerik: bu örnekte ek LZ4/zlib sıkıştırması yok; `0x79` çözüldüğünde doğrudan düz XML geliyor (`<root>...</root>`).

Çözmek için (repo içindeki codec ile):

```bash
cd /Users/ali/.local/share/opencode/worktree/05a626/township-cheat
source .venv/bin/activate
python3 - <<'PY'
from pathlib import Path
import ts_codec
p = Path.home()/"Library/Containers/com.playrix.township-mac/Data/Documents/LocalInfo.xml"
xml = ts_codec.decode_0x79(p.read_bytes())
Path('LocalInfo.decoded.xml').write_bytes(xml)
print('ok', len(xml))
PY
```

> Not: `ts_codec.decode_file()` bu dosyada zlib header beklediği için hata veriyor; `decode_0x79()` yeterli.

## Ne işe yarar?

`LocalInfo.xml` oyun içi ana ekonomi değerlerini (`money`, `moneyCash` vb.) tutmaz; daha çok **yerel/oturum/istemci tarafı durum** ve sunucu ile ilişkili meta verileri tutar. `GameInfo.xml`'deki asıl kayıt durumunu tamamlayan yardımcı dosyadır.

## İçerik / bölüm özeti

Kök: `<root>`

| Bölüm / alan | Anlamı | Düzenleme notu |
|---|---|---|
| `<Version ...>` | Kayıt/uygulama sürüm bilgisi (`version`, `FVer`, `timestamp`, `gameId`) | Dokunma. |
| `<AWS cityId="..." token="..."/>` | Sunucu/oturum kimliği ve erişim token'ı | **Hassas.** Paylaşma; değiştirme. |
| `<Friends ...>`, `<LastHelpers>`, `<NewFriends>`, `<RandomFriends>` | Sosyal/arkadaş listesi önbelleği | Genelde düzenlenmez. |
| `<ClanaData>`, `<ClanMembers>`, `<RegataCenter>` | Klan/regata yerel durumu | Dokunma. |
| `<Events>`, `<SeasonPassCenter>`, `<SeasonTicketCenter>` | Etkinlik/sezon geçişi yerel durum | Dokunma. |
| `<QuestsBook/>` | Görev kitabı yerel durumu |  |
| `<SaleWindowsPackageManager/>`, `<UnavailableWindows/>`, `<LevelUpWindow/>` | UI/pencere gösterim durumu |  |
| `<PerksManager/>`, `<BankOffersManager/>` | Perk/banka teklif yöneticisi durumu |  |
| `<CouponsPriceProvider/>` | Kupon/fiyat sağlayıcı durumu |  |
| `<MagicBeansCenter/>`, `<CascadeEventCenter/>` | Etkinlik merkezleri yerel durum |  |
| `<HSCashOp>...</HSCashOp>` | Cash işlem geçmişi/log'u (örn. `CashBalance(...)`, `SpendCash(...)`) | **Para değerinin kaynağı değil.** Sadece log/analitik amaçlı görünüyor; burayı değiştirmek bakiyeyi değiştirmez. |
| `<RegataInfo ...>`, `<FriendshipDay ...>` | Regata / arkadaşlık günü bilgisi |  |
| `<LocalVars/>` blokları | Bazı özelliklerin yerel değişkenleri |  |
| `<DataElem name="PackageSystem" ...>` vb. | Paket/CDN/metrik yerel veri deposu |  |
| `OtherPlayerProfilesLogicFeatureComponent ...` | Diğer oyuncu profili önbelleği | Kişisel/veri içerebilir. |

## Para / nüfus için hangi alan?

- **Altın / T-cash / seviye / nüfus düzenlemek için bu dosya kullanılmaz.**
- Bu değerler `GameInfo.xml` içindeki `Global/Var` alanlarındadır:
  - `money` (altın)
  - `moneyCash` (yeşil para / T-cash) + `GHash`
  - `levelup`, `experience`
  - `residents`, `maxResidents`

`LocalInfo.xml` içinde gördüğün `HSCashOp` kayıtları yalnızca geçmiş işlemlerin logudur (ör. "GameLoaded" bakiyesi, harcama sonucu). Bakiye değişikliği için `set_currency.py` / `set_level.py` / `set_residents.py` `GameInfo.xml` üzerinde çalışır.
