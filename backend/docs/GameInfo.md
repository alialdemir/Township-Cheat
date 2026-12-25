# GameInfo.xml

- **Kaynak (oyun):** `~/Library/Containers/com.playrix.township-mac/Data/Documents/GameInfo.xml`
- **Bu klasördeki kopyalar:**
  - `GameInfo.decoded.xml` — şifresi çözülmüş okunabilir XML
  - Orijinal şifreli dosya oyundaki yolda durur; bu depo içine şifreli kopyası konmadı.

## Dosya formatı / şifreleme

Bu dosya düz XML değildir. `ts_codec.py` ile çözülen özel bir format kullanır:

1. Dış katman: `0x79` imzalı özel XOR/seed sarmalayıcı (`decode_0x79`).
2. İç katman: `LZ4` blok sıkıştırma (`magic: 04 22 4d 18` + 4 bayt açılmış boyut + LZ4 block).
3. Sonuç: düz XML (`<root>...`).

Kod çözme / geri kodlama bu repodaki scriptlerle yapılır:

```bash
cd /Users/ali/.local/share/opencode/worktree/05a626/township-cheat
python3 -m venv .venv && source .venv/bin/activate && pip install lz4

# Çöz (decode)
python3 ts_codec.py /path/to/GameInfo.xml ./GameInfo.decoded.xml

# Yeniden paketle (encode) - mevcut scriptler set_* araçları içinde yapıyor
# (ts_codec.encode_file xml'i aynı dosya boyutuna göre paketler)
```

> Not: `encode_file`, oyunun buffer boyutu kontrolü nedeniyle **toplam dosya boyutunu koruyarak** yazar. Bu yüzden düzenleme sonrası aynı hedef boyuta sığmalıdır (mevcut `set_*` scriptleri bunu otomatik yapar).

## Nerede ne var (XML yapısı)

Kök: `<root>`

Önemli üst bölümler (dosyada görülen):
- `<Zoo>` / `<TownGround ...>` — şehir ızgarası/yerleşim verisi (tile/obje yerleşimi). Çok büyük bölüm.
- `<Train ...>` — tren durumu.
- `<Global> ... <Var name="..." v="..."/> ... </Global>` — asıl düzenlenecek oyun değişkenleri (para, seviye, nüfus, envanter sayaçları, görev/başarım durumları vb.). Bu bölümde ~2564 değişken var.

Pratik düzenleme neredeyse her zaman `Global/Var` alanları üzerinden yapılır.

## Önemli ayarlar (Global/Var)

Aşağıdaki isimler `name` alanıdır; değer `v` içindedir.

### Para / ekonomi
| Alan | Anlamı | Not |
|---|---|---|
| `money` | Altın (coins) | Ana para. 32-bit signed int sınırı: `2,147,483,647`. |
| `moneyCash` | Yeşil para (T-cash / cash) | Premium para. 32-bit signed int sınırı. |
| `GHash` | `moneyCash` doğrulama hash'i | `moneyCash` değişince birlikte güncellenmeli. `set_currency.py` bunu otomatik hesaplar. |
| `CashBought` | Satın alınmış cash işareti/sayacı | Oyun içi ekonomi durumu. |
| `BoughtCash` | Cash satın alındı bayrağı/sayacı |  |
| `CashPurchase` | Cash purchase sayacı |  |
| `ConfirmSpendCash` | Cash harcama onayı ayarı |  |
| `PigBank_Cash` | Kumbara cash miktarı |  |
| `PigBank_CashVer` | Kumbara sürümü |  |
| `GoldBullionCounter` | Altın külçe sayacı |  |
| `BoostMoneyOrder` | Para boost/order durumu |  |

### Seviye / XP
| Alan | Anlamı | Not |
|---|---|---|
| `levelup` | Oyuncu seviyesi | Oyun açılışta XP'ye göre seviyesi yeniden hesaplayabilir. |
| `experience` | Tecrübe (XP) | Seviye ile tutarlı olmalı; kalıcı etki için `levelup` ile birlikte yazmak daha güvenli. |
| `PayerTypeLevel` | Ödeme/profil seviyesi |  |
| `Playable_Showed_On_Level` | Gösterilen playable seviyesi |  |

### Nüfus
| Alan | Anlamı | Not |
|---|---|---|
| `residents` | Mevcut nüfus |  |
| `maxResidents` | Maksimum nüfus kapasitesi | `residents` ile birlikte güncellenmeli. |
| `Achievement_IncreasedPopulation` | Nüfus başarımı hedef/ilerleme | Oyun mantığına bağlı. |
| `Achievement_IncreasedPopulation_Current` | Nüfus başarımı mevcut değer |  |
| `MaxResidentsTrackingDisabled` | Nüfus takibi kapalı mı |  |
| `ExpandLevel` | Genişletme seviyesi | Harita genişleme ilerlemesiyle ilişkili. |

### Enerji / özel para benzerleri
| Alan | Anlamı | Not |
|---|---|---|
| `expeditionEnergy` | Keşif/expedition enerjisi |  |
| `expeditionDiamond` | Keşif elması |  |
| `ExpeditionInLastEnergy` | Son expedition enerji değeri |  |
| `ExpeditionLastEnergySpent` | Son harcanan enerji |  |
| `ExpeditionEnergyIconNextShowTime` | Enerji ikon gösterim zamanı |  |

### İnşaat / araç malzemeleri
| Alan | Anlamı | Not |
|---|---|---|
| `TNT` | TNT |  |
| `axe` | Balta |  |
| `drill` | Matkap |  |
| `jackhammer` | Kırıcı (jackhammer) |  |
| `hammerMat` | Çekiç malzemesi |  |
| `gem1`, `gem2`, `gem3` | Değerli taşlar |  |
| `Brick` | Tuğla |  |
| `Glass` | Cam |  |
| `Plita` | Levha/plaka (slab) |  |

### Kimlik / meta
| Alan | Anlamı | Not |
|---|---|---|
| `cityId` | Şehir/kayıt kimliği | Değiştirmeyin. |
| `gameId` | Oyun kimliği | Değiştirmeyin. |
| `gameStartDate` | Başlangıç zamanı (epoch) |  |
| `townName` | Kasaba adı | Güvenle değiştirilebilir (dikkatli). |
| `Citizenship` | Ülke kodu |  |
| `fbLoggedIn` | Facebook bağlı mı |  |
| `TermsOfService_AcceptedVersion` | ToS kabul sürümü |  |

### Depo / üretim / ekonomiyle ilgili diğer faydalı alanlar
| Alan | Anlamı | Not |
|---|---|---|
| `WareHouseCashUpgrade` | Ambar/depo cash upgrade seviyesi | Depo kapasitesiyle ilişkili. |
| `Achievement_GetFields` | Açılan tarla sayısı |  |
| `Achievement_ExpandField` | Genişletme/tarla ilerlemesi |  |
| `BLvl_*` | Fabrika seviye/boost bilgileri | Örn. `BLvl_bakery`, `BLvl_milkfactory`. |
| `*_Counter` | Envanter/ürün sayacı | Örn. `carrotCounter`, `bananaCounter`, `milkCounter` gibi (ürüne göre). |
| `*_factoryAnimCount` | Fabrika animasyon sayacı | Görsel/durum sayacı. |
| `buildingsSequence_*` | Bina sıra sayaçları |  |
| `Achievement_*`, `AchReward_*` | Başarım / ödül durumları | Görev ilerlemesini etkiler. |
| `Build_*_state` | Bina/görev inşa durumu | Görev zincirleri; rastgele değiştirmek ilerlemeyi bozabilir. |

## Güvenli düzenleme için önerilen yol

Manuel XML düzenlemek yerine mevcut scriptleri kullan:

```bash
cd /Users/ali/.local/share/opencode/worktree/05a626/township-cheat
source .venv/bin/activate

# Altın / cash
python3 set_currency.py --gold 2147483647 --cash 2147483647

# Seviye / XP
python3 set_level.py --level 999 --exp 2000000000

# Nüfus (residents + maxResidents birlikte)
python3 set_residents.py 97865
```

Önemli notlar:
- Oyunu kapatmadan düzenleme yapma (scriptler zaten kontrol ediyor).
- 32-bit sınırı aşma (`2,147,483,647`).
- Değişiklik öncesi yedek al (`.bak` scriptler tarafından alınır).
- Sunucu senkronizasyonu olan hesaplarda değerler geri alınabilir; risk sana ait.
