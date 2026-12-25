# GameInfo.decoded.xml – Alan Rehberi

Dosya, Township tarzı bir şehir kurma oyununun çözülmüş (decode edilmiş) kayıt dosyası. Aşağıdaki anlamlar alan adlarından ve değerlerden çıkarıldı; oyunun resmi bir dokümanı kullanılmadı.

**Güven düzeyi:** ✅ addan ve veriden açıkça anlaşılıyor · ❓ tahmin

## Kısa cevaplar

- **Joker (booster) değerleri var mı?** Evet, `<Global>` bölümünde. Ayrıntı: [Jokerler](#2-jokerler-boosterlar).
- **Bina seviyeleri yazıyor mu?** Kısmen. Fabrika yükseltmeleri `<Upgrade>` içinde. Evlerde ve süslemelerin çoğunda seviye alanı yok.
- **Harita koordinatları yazıyor mu?** Evet, her binada `i` ve `j` var.
- **Koordinat değişiyor mu?** Dosya yalnızca son konumu tutuyor; bina taşıma geçmişi görünmüyor.

> ⚠️ **Uyarı:** Dosyada `ServerCeReas` / `CeReas` adlı bir kayıt var: `VAR=experience, VAL=2000000000, SVAL=2190009`. Bu, deneyim puanının istemcide 2 milyar, sunucuda yaklaşık 2,19 milyon olduğunu işaretleyen bir hile tespiti kaydına benziyor (❓). `money` ve `moneyCash` de 2 milyar civarında. Değerleri elle değiştirmek hesabın kısıtlanmasına veya kapanmasına yol açabilir.

## 1. Genel yapı

Kök eleman `<root>`. Veriler üç biçimde saklanıyor:

1. XML özniteliği: `<Factory id="bakery" level="10"/>`
2. Öznitelik içinde JSON: `<Object data='{"i":17,"j":11,...}'/>`
3. İsim–değer çifti: `<Var name="money" v="..." t="i"/>`. `t`: `i` tam sayı, `b` doğru/yanlış, `d` veya `f` ondalıklı, yoksa metin.

Zaman alanlarının çoğu Unix zaman damgasıdır (saniye). `time`, `startTime`, `endTime` bunlara örnek.

### Tüm ana bölümler

| Bölüm | Ne işe yarar | Alt kayıt |
|---|---|---|
| `Zoo` | Hayvanat bahçesi haritası ve objeleri ✅ | 3 |
| `TownGround` | Şehir zemin haritası ✅ | 115 |
| `Buildings` | Şehirdeki binalar, tarlalar, süslemeler ✅ | 574 |
| `Trains` | Trenler, yükleri ve ödül düşme ayarları ✅ | 9 |
| `MapOrders` | Helikopter / harita siparişleri ✅ | 17 |
| `Mail` | Posta kutusu | 0 |
| `Balloons` | Balon ödülleri ❓ | 0 |
| `ReturnReward` | Oyuna dönüş ödülü ❓ | 0 |
| `IslandsInfo` | Gemiler, adalar ve ada sandığı ✅ | 10 |
| `AirInfo` | Uçak kargoları ✅ | 2 |
| `AirOrders` | Uçak yardım istekleri ✅ | 9 |
| `RetroCarCollection` | Klasik araba koleksiyonu ❓ | 7 |
| `WildParkStash` | Vahşi park deposu ❓ | 0 |
| `MegaCakeInfo` | Aşamalı özel yapının durumu ✅ | 0 |
| `DiscoDecorInfo` | Aşamalı özel yapının durumu ✅ | 0 |
| `WaterBungalowInfo` | Aşamalı özel yapının durumu ✅ | 0 |
| `JurassicPark` | Dinozor parkı ❓ | 7 |
| `SpaceRocketInfo` | Aşamalı özel yapının durumu ✅ | 0 |
| `ChineseNYTreeInfo` | Aşamalı özel yapının durumu ✅ | 0 |
| `Easter2017DecorInfo` | Aşamalı özel yapının durumu ✅ | 0 |
| `Halloween2017DecorInfo` | Aşamalı özel yapının durumu ✅ | 0 |
| `AnimalTowerDecorInfo` | Aşamalı özel yapının durumu ✅ | 0 |
| `FragmentedBeautyManager` | Parçalı süslemeler ❓ | 1 |
| `Ernie` | Bilgisayar karakteri Ernie'nin tren ve uçak verileri ❓ | 4 |
| `ZooInfo` | Hayvan alanları (paddock), hayvan parçaları ✅ | 1 |
| `Tests` | A/B testleri ✅ | 1 |
| `SentGifts` | Gönderilen hediyeler | 0 |
| `ReceivedGifts` | Alınan hediyeler | 0 |
| `ReceivedBoxes` | Alınan kutular | 0 |
| `OfflineBoxes` | Çevrimdışı kutular ❓ | 0 |
| `DailyBonusRewardDay6` | Günlük bonusun 6. gün ödülü ✅ | 1 |
| `VipDailyBonusRewardDay6` | VIP günlük bonusun 6. gün ödülü ✅ | 2 |
| `AchievementForTime` | Süreli başarımlar ❓ | 3 |
| `AchievementVisitedFriends` | Arkadaş ziyareti başarımı ❓ | 0 |
| `ComingLetters` | Gelecek mektuplar ❓ | 0 |
| `Upgrade` | Fabrika, tren ve ada yükseltmeleri ✅ | 24 |
| `SaleOff` | İndirim ve satış teklifleri ✅ | 15 |
| `SalePacks` | Sabit satış paketlerinin içeriği ✅ | 1 |
| `Return` | Biten etkinliğe dönüş zamanı ❓ | 0 |
| `SpecialContent` | Sezonluk içerik paketleri ✅ | 13 |
| `Events` | Etkinlik merkezi ✅ | 2 |
| `RegataCenter` | Regata (kulüp yarışı): takım, puan, takvim ✅ | 23 |
| `TimedEntityManager` | Süreli öğe yöneticisi ❓ | 0 |
| `SeasonPassCenter` | Sezon pası ✅ | 0 |
| `SeasonTicketCenter` | Sezon bileti: ödül yolu ve görevler ✅ | 2 |
| `QuestsBook` | Görev defteri ✅ | 6 |
| `SaleWindowsPackageManager` | Satış penceresi paketleri ❓ | 0 |
| `UnavailableWindows` | Kapalı pencereler ❓ | 0 |
| `LevelUpWindow` | Seviye atlama penceresi ❓ | 0 |
| `PerksManager` | Avantajlar ❓ | 0 |
| `BankOffersManager` | Banka teklifleri ❓ | 0 |
| `PlayablesNew` | Oynanabilir reklamlar ❓ | 0 |
| `RateUs` | Oyunu puanlama durumu ✅ | 1 |
| `CherylTutorial` | Tamamlanan öğreticiler ✅ | 1 |
| `XSollaConnect` | Xsolla ödeme bağlantısı ❓ | 0 |
| `CouponsPriceProvider` | Kupon fiyatları ❓ | 0 |
| `MagicBeansCenter` | Sihirli fasulye etkinliği ✅ | 1 |
| `CascadeEventCenter` | Zincirleme etkinlik merkezi ❓ | 0 |
| `Skins` | Görünümler (skin) ✅ | 39 |
| `PromoManager` | Promosyonlar ❓ | 0 |
| `Laboratory` | Laboratuvar süreli güçlendirmeleri ✅ | 4 |
| `ArtInfo` | Müze eserleri ✅ | 92 |
| `BuildingsStash` | Depoya kaldırılmış süslemeler ✅ | 8 |
| `TimerResources` | Zamanla yenilenen kaynaklar (Match-3 canı) ✅ | 1 |
| `PromoCodeWindow` | Promosyon kodu ödülleri ❓ | 0 |
| `Minigames` | Mini oyunlar (Match3, ParkingJam) ✅ | 2 |
| `DataStoreCollection` | Etkinliklerin ve oyun özelliklerinin iç verisi ✅ | 6 |
| `IdfaAction` | Reklam izni ve cihaz bilgisi ✅ | 2 |
| `AgeRestrictionsManager` | Yaş kısıtlamaları ✅ | 1 |
| `Devices` | Hesaba girilen cihazlar ✅ | 10 |
| `DeviceCompatibility` | Cihaz uyumluluk bayrakları ❓ | 2 |
| `FriendsReferralSystem` | Arkadaş davet sistemi ❓ | 0 |
| `ACService` | Kısaltması belli değil ❓ | 0 |
| `Sessions` | Oyun oturumu kayıtları ❓ | 7 |
| `MyClan` | Kulüp bilgisi ❓ | 0 |
| `ChatLivesInbox` | Sohbetten gelen canlar ❓ | 8 |
| `FriendIds` | Arkadaş kimlikleri ❓ | 0 |
| `FollowedFriendIds` | Takip edilenler ❓ | 15 |
| `FollowerIds` | Takipçiler ❓ | 0 |
| `NewFollowerIds` | Yeni takipçiler ❓ | 0 |
| `InvitedFriends` | Davet edilenler ❓ | 0 |
| `LastHelperIds` | Son yardım edenler ❓ | 4 |
| `Likes` | Beğeniler ❓ | 0 |
| `incompleteIAP` | Tamamlanmamış uygulama içi satın almalar ❓ | 0 |
| `incompletePurchases` | Tamamlanmamış satın almalar ❓ | 1 |
| `consumedPurchases` | Teslim edilmiş satın almalar ❓ | 0 |
| `AlternativePaymentsTransactions` | Alternatif ödeme işlemleri ❓ | 0 |
| `LocalData` | Yerel veriler ❓ | 2 |
| `PurchaseAttempts` | Satın alma denemeleri ❓ | 0 |
| `PromoPurchaseAttempts` | Promosyonlu satın alma denemeleri ❓ | 0 |
| `BankManager` | Oyun bankası ❓ | 1 |
| `coupons` | Kuponlar ❓ | 3 |
| `RunOnBundleVersions` | Oyunun çalıştırıldığı sürümler ❓ | 20 |
| `News` | Oyun haberleri ❓ | 30 |
| `Local` | Cihaza özel ayarlar, bildirim ve reklam kayıtları ✅ | 64 |
| `Global` | Ana değişkenler: para, deneyim, jokerler, depo stoğu, görev ve öğretici durumları ✅ | 2565 |
| `GameInfoPatcher` | Kayıt dosyası güncelleme/dönüştürme ❓ | 0 |

## 2. Jokerler (boosterlar)

Hepsi `<Global>` içinde `<Var name="..." v="..."/>` olarak duruyor. Türkçe adlar alan adından yapılmış yorumdur.

| Alan | Anlamı | Dosyadaki değer |
|---|---|---|
| `m3Bomb` | Bomba | 5 |
| `m3Line` | Roket / çizgi | 5 |
| `m3RainbowBall` | Gökkuşağı topu | 2 |
| `m3Mallet` | Tokmak | 3 |
| `m3HorizontalLine` | Yatay çizgi | 0 |
| `m3VerticalLine` | Dikey çizgi | 0 |
| `m3Reshuffle` | Karıştırma | 28 |
| `m3Hammer` | Çekiç | 0 |
| `m3Sledgehammer` | Balyoz | 0 |
| `m3Glove` | Eldiven | 0 |
| `m3Airplane` | Uçak | 0 |
| `m3BombAndRocket` | Bomba + roket | 0 |
| `match3Life` | Match-3 canı | 5 |
| `Match3Lives_infTime` | Sınırsız can süresi | 0 |
| `Match3BombLineBoost_infTime` | Sınırsız bomba/roket süresi | 0 |
| `Match3LightningBoost_infTime` | Sınırsız yıldırım süresi | 0 |
| `Match3FishMultiplier_infTime` | Sınırsız balık çarpanı süresi | 0 |

- `match3Hammer`, `match3VerLine`, `match3HorLine` gibi `match3*` alanları 0. Eski adlandırma olabilir ❓.
- `<Minigames>` içindeki `UNLOCK_BOOSTER_*` ve `*_unlocked` alanları jokerin **adedini değil**, kilidinin açılma durumunu tutuyor.
- `SalePacks`, `SaleOff` ve `SeasonTicketCenter` içindeki `m3Bomb` vb. değerler **satış veya ödül içeriği**, envanteriniz değil.

### Laboratuvar güçlendirmeleri

| boostId | Bitiş (Unix) |
|---|---|
| BoostTimeFactory | 1796384207 |
| BoostTimeMarket | 1796471964 |

## 3. Para, seviye ve malzemeler

| Alan | Anlamı | Değer |
|---|---|---|
| `money` | Jeton (coin) ❓ | 2000000149 |
| `moneyCash` | Oyun nakdi (T-cash) ❓ | 1999958921 |
| `experience` | Deneyim puanı ✅ | 2000787426 |
| `levelup` | Oyuncu seviyesi ❓ (bir etkinlik kaydında başlangıç seviyesi 714 yazıyor) | 999 |
| `townName` | Şehir adı ✅ | Witcher farm |
| `cityId` | Şehir kimliği ✅ | nQIbuEajZs |
| `EarnedCoins` | Kazanılan jeton ❓ | 2243361 |
| `spentCash` | Harcanan nakit ❓ | 14237309 |
| `earnedCash` | Kazanılan nakit ❓ | 90144 |
| `BoughtCash` | Satın alınan nakit ❓ | 0 |
| `RegataCash` | Regata parası ❓ | 277 |
| `gem1` | Değerli taş 1 | 4 |
| `gem2` | Değerli taş 2 | 7 |
| `gem3` | Değerli taş 3 | 3 |
| `expeditionEnergy` | Keşif enerjisi ✅ | 69 |
| `expeditionDiamond` | Keşif elması ❓ | 24245 |
| `Brick` | Tuğla | 2 |
| `Glass` | Cam | 3 |
| `Plita` | Levha / plaka ❓ | 1 |
| `hammerMat` | Çekiç | 3 |
| `nailMat` | Çivi | 1 |
| `paintRedMat` | Kırmızı boya | 6 |
| `axe` | Balta | 0 |
| `pick` | Kazma | 4 |
| `drill` | Matkap | 0 |
| `jackhammer` | Kırıcı | 0 |
| `powersaw` | Elektrikli testere | 0 |
| `TNT` | Dinamit | 0 |

Match-3'te tamamlanan seviye sayısı: `m3_comp_lvls = 754` (`<Minigames>` içinde).

### Depo stoğu (`*Counter`)

`<Global>` içinde adı `Counter` ile biten alanlar ürün adetleri gibi görünüyor (❓). Sıfırdan büyük ürünler:

| Ürün | Adet |
|---|---|
| potato | 34 |
| rubberTree | 24 |
| pine | 23 |
| strawberry | 22 |
| carrot | 21 |
| cork | 20 |
| pigfeed | 20 |
| chickenfeed | 18 |
| downFeather | 17 |
| beefeed | 12 |
| cowfeed | 11 |
| cotton | 9 |
| mint | 9 |
| sheepfeed | 6 |
| mushroomfeed | 6 |
| soybean | 5 |
| jasmine | 3 |
| fruitice | 3 |
| doughnut | 3 |
| plastic | 3 |
| silk | 2 |
| coffee | 2 |
| chocobar | 2 |
| suit | 2 |
| coffeecake | 2 |
| coconut | 2 |
| watermelon | 2 |
| bigFeather | 2 |
| rice | 1 |
| peanut | 1 |
| coconutmacaroon | 1 |
| sweater | 1 |
| marker | 1 |
| banana | 1 |
| pineapple | 1 |
| plum | 1 |

## 4. Binalar: seviyeler

### Fabrika yükseltmeleri (`<Upgrade><Factory>`) ✅

`level` yükseltme seviyesi. `xpBonus`, `moneyBonus`, `timeBonus`, `shelfBonus` sırasıyla deneyim, para, süre ve raf bonusları (❓). `slx` anlaşılamadı.

| Fabrika | level | xp | para | süre | raf |
|---|---|---|---|---|---|
| bakery | 10 | 20 | 5 | 15 | 1 |
| candyfactory | 2 | - | 5 | - | - |
| chipsfactory | 3 | 5 | - | 5 | - |
| chocolatefactory | 3 | - | 10 | - | - |
| clothingfactory | 4 | 5 | 5 | 5 | - |
| cottonfactory | 4 | 5 | 5 | 5 | - |
| fastfoodfactory | 3 | - | 5 | 5 | - |
| frenchrestaurant | 3 | - | 5 | 5 | - |
| furniturefactory | 3 | - | 10 | - | - |
| housewaresfactory | 2 | - | 5 | - | - |
| icecreamfactory | 3 | - | 10 | - | - |
| jewelryfactory | 13 | 25 | - | 25 | 2 |
| mexfoodfactory | 2 | 5 | - | - | - |
| milkfactory | 53 | 100 | 100 | 50 | 2 |
| mill | 13 | - | - | 50 | 2 |
| paperfactory | 3 | - | 5 | 5 | - |
| semifinishedfactory | 2 | 5 | - | - | - |
| spongefactory | 2 | 5 | - | - | - |
| sugarfactory | 5 | 5 | 5 | 10 | - |
| wheelfactory | 2 | 5 | - | - | - |

### Diğer seviyeler

| Yapı | Seviye |
|---|---|
| Tren 1 | 31 |
| Tren 2 | 31 |
| Tren 3 | 31 |
| Ada i2 | 2 |
| Nakit deposu (`WareHouseCashUpgrade`) ❓ | 67 |
| `MegaCakeInfo` aşaması | 8 |
| `DiscoDecorInfo` aşaması | 3 |
| `WaterBungalowInfo` aşaması | 3 |
| `SpaceRocketInfo` aşaması | 10 |
| `ChineseNYTreeInfo` aşaması | 5 |
| `Easter2017DecorInfo` aşaması | 7 |
| `Halloween2017DecorInfo` aşaması | 7 |
| `AnimalTowerDecorInfo` aşaması | 1 |

### `BLvl_*` alanları ❓

`<Global>` içinde her fabrika için bir `BLvl_` değeri var. `Upgrade` seviyesiyle uyuşmuyor (ör. fırın: `BLvl_bakery=2`, yükseltme `level=10`) ve bazıları 1000. Bu yüzden bina seviyesi olduğunu söyleyemiyorum.

| Alan | Değer |
|---|---|
| `BLvl_jamfactory` | 31 |
| `BLvl_vegancafe` | 1000 |
| `BLvl_jewelryfactory` | 53 |
| `BLvl_cowfactory` | 1 |
| `BLvl_beefactory` | 35 |
| `BLvl_housewaresfactory` | 40 |
| `BLvl_pigfactory` | 42 |
| `BLvl_mexfoodfactory` | 45 |
| `BLvl_semifinishedfactory` | 34 |
| `BLvl_chipsfactory` | 18 |
| `BLvl_furniturefactory` | 47 |
| `BLvl_wheelfactory` | 37 |
| `BLvl_sugarfactory` | 7 |
| `BLvl_fastfoodfactory` | 21 |
| `BLvl_spongefactory` | 33 |
| `BLvl_chickenfactory` | 6 |
| `BLvl_chocolatefactory` | 30 |
| `BLvl_sheepfactory` | 11 |
| `BLvl_cottonfactory` | 12 |
| `BLvl_candyfactory` | 44 |
| `BLvl_paperfactory` | 20 |
| `BLvl_mill` | 3 |
| `BLvl_smeltery` | 24 |
| `BLvl_clothingfactory` | 16 |
| `BLvl_duckfactory` | 48 |
| `BLvl_shoefactory` | 50 |
| `BLvl_bakery` | 2 |
| `BLvl_milkfactory` | 4 |
| `BLvl_icecreamfactory` | 25 |
| `BLvl_stationeryfactory` | 48 |
| `BLvl_sushifactory` | 1000 |
| `BLvl_scentfactory` | 1000 |
| `BLvl_roasterfactory` | 1000 |
| `BLvl_cakefactory` | 1000 |
| `BLvl_drinksfactory` | 1000 |
| `BLvl_hotdogfactory` | 1000 |
| `BLvl_kitchenwarefactory` | 1000 |
| `BLvl_featherfactory` | 1000 |
| `BLvl_bouquetfactory` | 1000 |
| `BLvl_italyfoodfactory` | 1000 |
| `BLvl_coffeefactory` | 1000 |
| `BLvl_frenchrestaurant` | 1000 |
| `BLvl_tea_factory` | 1000 |
| `BLvl_factory_music_instruments` | 1000 |
| `BLvl_petfactory` | 1000 |
| `BLvl_gardeningfactory` | 1000 |
| `BLvl_holidayfactory` | 1000 |
| `BLvl_mushroomfactory` | 1000 |
| `BLvl_dollfactory` | 1000 |
| `BLvl_bagfactory` | 1000 |
| `BLvl_otterfactory` | 58 |

## 5. Harita ve koordinatlar

### Bina kaydı (`<Buildings><Object data="{...}">`)

| Alan | Anlamı |
|---|---|
| `bid` | Binanın benzersiz kimliği; çoğunda tarih-saat biçiminde ✅ |
| `storeId` | Bina türü ✅ |
| `i`, `j` | Izgara üzerindeki konum ✅ |
| `mirror` | 1 ise bina aynalanmış ❓ |
| `state` | Durum kodu (inşa, hazır, üretimde) ❓ |
| `buildTime` | İnşa süresi, saniye ✅ |
| `endTime` | Bitiş zamanı ✅ |
| `time` | Kaydın zamanı ❓ |
| `slotsCount`, `ordersCount` | Üretim yuvası ve sipariş sayısı ❓ |
| `productIdN` | N. yuvadaki ürün ✅ |
| `orderTimeN`, `orderMaxTimeN` | Kalan süre ve toplam süre; negatifse süresi geçmiş ❓ |
| `readyN` | Ürün hazır ✅ |
| `amountN` | Üretilen adet ❓ |
| `skinItem` | Görünüm kimliği ❓ |
| `marketOffers` | Pazardaki teklifler ✅ |
| `orders` (tradehouse) | Takas istekleri ✅ |
| `depth`, `field` (digging) | Maden derinliği ve kazı ızgarası ✅ |

- Şehirde 574, hayvanat bahçesinde 145 obje var.
- Şehirde `i` 1–82, `j` 0–75 aralığında.
- `expandBuy` kayıtları arazi genişletme alanları gibi görünüyor ❓.
- `markerPosX/Y` (siparişler) ve `IslandsDailyChestInfo x/y` ekrandaki işaret konumlarıdır, bina konumu değildir ❓.

### Zemin haritası (`<TownGround>`)

Şehirde 115 satır × 115 sütun. `j` satır numarası, `v` o satırdaki karolar, `d` karo başına ikinci bir bayrak. Hayvanat bahçesinde 80 satır var.

Karakterler `v` için `* + , ( )`, `d` için `y a u n`. Anlamları dosyada yazmıyor; zemin tipi ve açık/kilitli alan olabilir ❓.

### Koordinat değiştirmek

Konum dosyada düz sayı olarak duruyor, yani metin olarak değiştirilebilir. Ancak:

- Bina boyutları dosyada yazmıyor, bu yüzden üst üste binme kolayca olur.
- Oyun sunucu kaydıyla karşılaştırıp değişikliği geri alabilir veya işaretleyebilir.
- Güvenli yol, binayı oyunun içinden taşımaktır.

## 6. Diğer önemli alanlar

| Yer | Alanlar | Anlamı |
|---|---|---|
| `Trains/train` | `productId_N`, `productCount_N`, `trainTimeInProgress` | Vagonların istediği ürün, adet, sefer süresi |
| `MapOrders/order` | `rewardCoins`, `rewardCash`, `rewardExp`, `productN`, `amountN`, `isFilledN` | Sipariş ödülü ve istenen ürünler |
| `AirInfo/AirCont` | `iNt`, `iNc`, `rNt`, `rNc` | Kasa ürünü/adedi ve ödül türü/miktarı ❓ |
| `IslandsInfo/sInfo` | `state`, `traveltime`, `order`, `chest` | Gemi durumu, yol süresi, yük, sandık |
| `ArtInfo/aInfo` | `id`, `count`, `date` | Eser, adet, alınma tarihi |
| `RegataCenter` | `score`, `league`, `pos`, `Team/Clan` | Yarış puanı, lig, sıra, rakip kulüpler |
| `SeasonTicketCenter` | `score`, `premium`, `Stage/Reward`, `DailyTasks` | Bilet puanı, ücretli yol, ödüller, görevler |
| `Skins/item` | `id`, `current` | Nesne ve seçili görünüm |
| `DataStoreCollection` | `DataElem name/type/value` | İç içe veri ağacı; bazı adlar Base64 kodlu |

## 7. Gizlilik

Dosyada cihaz kimlikleri (`Devices`, `IdfaAction`), şehir kimliği ve başka oyuncuların veya kulüplerin adları var. Dosyayı herkese açık paylaşmayın.

## Ek: Bina koordinatları (şehir)

Her çift `(i, j)`. Tarlalar `fielditself` satırındadır.

| storeId | Adet | Konumlar |
|---|---|---|
| `Archery_Range` | 1 | (44,28) |
| `Ballet_school` | 1 | (39,34) |
| `CitySign` | 1 | (8,25) |
| `Ice_Arena` | 1 | (40,33) |
| `Pottery_Workshop` | 1 | (45,29) |
| `WareHouseCash` | 1 | (13,5) |
| `airfield_v1` | 1 | (21,28) |
| `airport` | 1 | (14,47) |
| `artefactmuseum` | 1 | (19,22) |
| `bagfactory` | 1 | (42,32) |
| `bakery` | 1 | (22,34) |
| `bank_v1` | 1 | (42,42) |
| `barbershop` | 1 | (80,45) |
| `barder_v1` | 1 | (21,17) |
| `barista_school` | 1 | (55,18) |
| `beefactory` | 2 | (28,40) (31,40) |
| `bike_rental` | 1 | (38,45) |
| `bookShop` | 1 | (45,34) |
| `bouquetfactory` | 1 | (59,24) |
| `bowling` | 1 | (21,24) |
| `bridalBoutique` | 1 | (77,46) |
| `buek1` | 8 | (53,72) (29,51) (19,48) (35,60) (32,54) (38,63) (44,66) (47,69) |
| `buek3` | 17 | (53,73) (53,74) (29,53) (29,52) (35,62) (35,61) (32,59) (32,58) (32,57) (32,56) (32,55) (38,64) (38,65) (47,71) (47,70) (44,68) (44,67) |
| `buek4` | 28 | (52,72) (26,51) (27,51) (28,51) (17,48) (18,48) (36,63) (34,60) (33,60) (12,48) (13,48) (14,48) (15,48) (16,48) (31,54) (30,54) (37,63) (39,66) (40,66) (41,66) (42,66) (43,66) (51,72) (50,72) (49,72) (48,72) (46,69) (45,69) |
| `buek6` | 6 | (29,54) (35,63) (32,60) (38,66) (47,72) (44,69) |
| `buek7` | 2 | (53,75) (19,49) |
| `buek8` | 2 | (11,48) (25,51) |
| `bus_station` | 1 | (1,28) |
| `cafe1_01` | 1 | (31,17) |
| `cakefactory` | 1 | (40,35) |
| `candyfactory` | 1 | (31,31) |
| `car_wash` | 1 | (41,40) |
| `car_workshop` | 1 | (43,22) |
| `chargingStation` | 1 | (81,47) |
| `chickenfactory` | 3 | (28,46) (22,46) (25,46) |
| `chipsfactory` | 1 | (31,34) |
| `chocolatefactory` | 1 | (16,40) |
| `cinema1_01` | 1 | (19,27) |
| `circus_v1` | 1 | (26,28) |
| `cityhall_v1` | 1 | (19,19) |
| `citymarket` | 1 | (34,18) |
| `clan_castle` | 1 | (5,44) |
| `climbing_wall` | 1 | (41,22) |
| `clothingfactory` | 1 | (19,34) |
| `coastguard` | 1 | (30,52) |
| `coffeefactory` | 1 | (36,26) |
| `comic_store` | 1 | (31,16) |
| `concertHall` | 1 | (50,28) |
| `concert_venue` | 1 | (39,40) |
| `cottonfactory` | 1 | (13,43) |
| `court_of_law` | 1 | (13,28) |
| `cowfactory` | 3 | (22,43) (25,43) (28,43) |
| `coworking` | 1 | (40,39) |
| `cyberarena` | 1 | (79,51) |
| `digging` | 1 | (10,35) |
| `digital_store` | 1 | (50,16) |
| `divingstation` | 1 | (28,50) |
| `dog_training` | 1 | (41,43) |
| `dollfactory` | 1 | (48,27) |
| `dolphinarium` | 1 | (42,39) |
| `donut_shop` | 1 | (37,22) |
| `drinksfactory` | 1 | (43,37) |
| `drivein_cinema_v1` | 1 | (24,25) |
| `duckfactory` | 2 | (26,50) (35,59) |
| `event_center` | 1 | (2,37) |
| `expandBuy` | 1 | (23,50) |
| `factory_music_instruments` | 1 | (56,19) |
| `fashion` | 1 | (26,21) |
| `fastfoodfactory` | 1 | (25,31) |
| `featherfactory` | 1 | (36,28) |
| `fielditself` | 180 | (45,50) (44,50) (43,50) (42,50) (41,50) (40,50) (39,50) (38,50) (37,50) (36,50) (35,50) (34,50) (33,50) (32,50) (31,50) (30,50) (30,49) (31,49) (32,49) (33,49) (34,49) (35,49) (36,49) (37,49) (38,49) (39,49) (40,49) (41,49) (42,49) (43,49) (44,49) (45,49) (46,49) (47,49) (48,49) (49,49) (50,49) (50,48) (49,48) (48,48) (47,48) (46,48) (45,48) (44,48) (43,48) (42,48) (41,48) (40,48) (39,48) (38,48) (37,48) (36,48) (35,48) (34,48) (33,48) (32,48) (31,48) (30,48) (19,46) (20,46) (20,45) (19,45) (19,43) (20,43) (20,42) (19,42) (19,40) (20,40) (20,39) (19,39) (19,36) (20,36) (20,37) (19,37) (8,37) (8,36) (8,32) (16,24) (15,24) (14,24) (13,24) (12,24) (13,23) (12,22) (11,22) (15,6) (13,6) (16,21) (12,21) (11,20) (16,11) (13,13) (15,16) (16,18) (15,18) (15,19) (12,17) (13,16) (13,18) (15,9) (16,20) (16,19) (14,19) (15,7) (14,14) (13,12) (13,19) (16,17) (14,10) (16,13) (15,13) (15,12) (15,15) (15,11) (14,18) (14,12) (14,7) (16,15) (16,9) (13,9) (14,8) (13,17) (16,16) (12,20) (16,14) (13,15) (15,10) (14,17) (13,20) (14,20) (16,12) (12,11) (12,16) (15,17) (15,20) (12,10) (14,13) (15,14) (16,7) (14,9) (16,10) (12,19) (12,18) (12,15) (13,10) (14,15) (14,11) (13,11) (13,14) (12,9) (15,8) (14,21) (15,21) (13,7) (16,6) (14,6) (16,8) (13,8) (13,21) (11,19) (13,22) (14,22) (11,21) (15,22) (16,22) (16,23) (15,23) (14,23) (12,23) (11,23) (11,24) (9,23) (9,22) (9,21) (8,26) (8,27) (8,28) (8,29) (8,30) (8,31) |
| `film_studio` | 1 | (34,23) |
| `firestation` | 1 | (19,16) |
| `flower_shop` | 1 | (44,24) |
| `frenchrestaurant` | 1 | (37,60) |
| `furniturefactory` | 1 | (13,40) |
| `garage_v1` | 1 | (31,18) |
| `gardeningfactory` | 1 | (51,14) |
| `gasstation_v1` | 1 | (24,23) |
| `golden_palace` | 1 | (26,17) |
| `golf` | 1 | (34,26) |
| `green20` | 1 | (31,10) |
| `green5_2` | 2 | (26,10) (21,10) |
| `greenhouse` | 1 | (34,21) |
| `gym` | 1 | (34,24) |
| `harbor` | 1 | (20,50) |
| `hay` | 1 | (16,5) |
| `helicplace` | 1 | (11,47) |
| `hippodrome` | 1 | (45,23) |
| `holidayfactory` | 1 | (48,15) |
| `hospital` | 1 | (22,18) |
| `hotdogfactory` | 1 | (36,24) |
| `hotel_v1` | 1 | (19,28) |
| `house10` | 6 | (39,12) (41,14) (39,14) (41,12) (40,14) (40,12) |
| `house17` | 4 | (29,14) (31,14) (30,14) (32,14) |
| `house19` | 5 | (27,8) (24,10) (24,8) (25,9) (27,10) |
| `house2` | 4 | (24,14) (27,14) (25,14) (26,14) |
| `house21` | 5 | (37,4) (35,5) (34,4) (37,6) (34,6) |
| `house25` | 4 | (19,14) (22,14) (20,14) (40,31) |
| `house26` | 4 | (29,12) (30,12) (32,12) (31,12) |
| `house33` | 4 | (42,4) (42,6) (40,6) (40,4) |
| `house38` | 4 | (36,14) (37,14) (35,14) (34,14) |
| `house40` | 4 | (19,12) (21,12) (22,12) (20,12) |
| `house43` | 3 | (19,8) (19,9) (50,14) |
| `house45` | 4 | (24,12) (26,12) (25,12) (27,12) |
| `house48` | 4 | (37,12) (35,12) (34,12) (36,12) |
| `house56` | 5 | (20,8) (20,10) (22,10) (21,9) (22,8) |
| `house57` | 5 | (32,8) (29,10) (29,8) (32,10) (30,9) |
| `house58` | 6 | (34,8) (37,9) (37,8) (37,10) (34,9) (34,10) |
| `house59` | 4 | (31,4) (29,6) (29,4) (31,6) |
| `house60` | 4 | (43,8) (43,10) (40,8) (40,10) |
| `house61` | 6 | (34,1) (34,2) (37,1) (34,0) (37,0) (37,2) |
| `house62` | 4 | (26,4) (24,6) (26,6) (26,5) |
| `house63` | 5 | (31,0) (26,2) (24,0) (29,2) (26,0) |
| `house65` | 4 | (21,2) (19,2) (21,0) (19,0) |
| `house81` | 1 | (34,36) |
| `housewaresfactory` | 1 | (28,31) |
| `hydropower` | 1 | (39,63) |
| `icecreamfactory` | 1 | (16,34) |
| `industry_academy` | 1 | (24,19) |
| `italyfoodfactory` | 1 | (59,22) |
| `jamfactory` | 1 | (19,31) |
| `jazzClub` | 1 | (48,29) |
| `jewelryfactory` | 1 | (22,37) |
| `karting` | 1 | (16,28) |
| `kindergarten` | 1 | (39,44) |
| `kitchenwarefactory` | 1 | (61,28) |
| `laboratory` | 1 | (29,25) |
| `laundry_v1` | 1 | (19,17) |
| `library` | 1 | (24,16) |
| `lighthouse` | 1 | (40,45) |
| `mexfoodfactory` | 1 | (13,31) |
| `milkfactory` | 1 | (10,31) |
| `mill` | 3 | (25,37) (28,37) (31,37) |
| `monument1` | 1 | (20,17) |
| `motorshow` | 1 | (29,19) |
| `museum_v1` | 1 | (24,17) |
| `mushroomfactory` | 1 | (41,21) |
| `music_shop_v1` | 1 | (32,28) |
| `observatory` | 1 | (22,19) |
| `office_center` | 1 | (39,45) |
| `office_v1` | 1 | (19,23) |
| `organ_hall` | 1 | (39,32) |
| `otterfactory` | 1 | (39,60) |
| `palma4` | 1 | (11,42) |
| `paperfactory` | 1 | (16,37) |
| `petHotel` | 1 | (50,20) |
| `petfactory` | 1 | (52,16) |
| `petstore` | 1 | (24,21) |
| `photo_v1` | 1 | (26,19) |
| `pigfactory` | 2 | (31,46) (31,43) |
| `pizzeria` | 1 | (29,23) |
| `planetarium` | 1 | (41,24) |
| `police` | 1 | (31,19) |
| `poolhall` | 1 | (79,53) |
| `post_office_v1` | 1 | (21,25) |
| `racing` | 1 | (38,23) |
| `radiotelescope` | 1 | (77,51) |
| `railway_station` | 1 | (8,35) |
| `railways` | 3 | (7,37) (6,37) (5,37) |
| `roasterfactory` | 1 | (50,34) |
| `rocket_ride` | 1 | (21,22) |
| `roller` | 1 | (31,23) |
| `rollerRink` | 1 | (40,37) |
| `scarecrow` | 1 | (14,16) |
| `scentfactory` | 1 | (52,33) |
| `school_v1` | 1 | (21,16) |
| `sciencemuseum` | 1 | (42,29) |
| `scoutcamp` | 1 | (76,50) |
| `semifinishedfactory` | 1 | (22,31) |
| `shack` | 1 | (25,56) |
| `sheepfactory` | 2 | (22,40) (25,40) |
| `shoefactory` | 1 | (16,31) |
| `skatePark` | 1 | (75,47) |
| `smeltery` | 3 | (13,37) (9,37) (11,37) |
| `souvenirShop` | 1 | (74,48) |
| `spa_center` | 1 | (10,28) |
| `spongefactory` | 1 | (28,34) |
| `stadium_v1` | 1 | (29,28) |
| `stationeryfactory` | 1 | (10,40) |
| `store_101` | 1 | (29,21) |
| `sugarfactory` | 1 | (25,34) |
| `supermarket` | 1 | (29,18) |
| `sushifactory` | 1 | (37,33) |
| `taxi_v1` | 1 | (24,28) |
| `tea_factory` | 1 | (56,21) |
| `theatre_v1` | 1 | (29,22) |
| `toyshop_v1` | 1 | (26,23) |
| `tractor_and_hay` | 1 | (16,4) |
| `tradehouse` | 1 | (48,17) |
| `travelAgency` | 1 | (78,46) |
| `tv_v1` | 1 | (19,25) |
| `tvtower_v1` | 1 | (20,23) |
| `univers_v1` | 1 | (21,19) |
| `vegancafe` | 1 | (82,61) |
| `veterinary_clinic` | 1 | (44,41) |
| `wastesorting` | 1 | (75,49) |
| `water_park` | 1 | (31,25) |
| `wavePool` | 1 | (42,35) |
| `weatherstation` | 1 | (26,18) |
| `wharf` | 1 | (33,58) |
| `wheel_v1` | 1 | (26,25) |
| `wheelfactory` | 1 | (16,43) |
| `white_fence` | 41 | (17,11) (17,8) (17,10) (11,17) (17,13) (17,15) (11,18) (10,23) (17,21) (17,18) (17,19) (12,25) (10,22) (17,16) (17,17) (14,25) (10,24) (17,3) (17,14) (11,25) (17,20) (10,18) (11,16) (10,19) (10,21) (10,20) (10,25) (17,24) (17,23) (13,25) (15,25) (17,5) (17,4) (17,12) (17,22) (17,9) (11,15) (17,6) (17,7) (16,25) (17,25) |
| `widden_house_v1` | 1 | (29,16) |
| `yacht_pier` | 1 | (7,48) |
| `yogaCenter` | 1 | (38,36) |

## Ek: Hayvanat bahçesi objeleri

`expandBuy` dışındakiler:

| storeId | i | j |
|---|---|---|
| `help_poster` | 26 | 53 |
| `parking` | 23 | 58 |
| `lootboxstore` | 28 | 51 |
| `paddock_bear` | 22 | 43 |
| `paddock_flamingo` | 26 | 43 |
| `green2` | 30 | 44 |
| `green20` | 20 | 44 |
| `green20` | 18 | 51 |
| `track` | 19 | 49 |
| `track` | 30 | 45 |
| `green10` | 31 | 45 |
| `green10` | 30 | 43 |
| `green10` | 19 | 47 |
| `green10` | 19 | 46 |
| `green10` | 19 | 50 |
| `green14` | 29 | 43 |
| `green14` | 19 | 45 |
| `green14` | 19 | 51 |