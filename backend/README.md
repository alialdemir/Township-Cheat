# Township Backend

Township (Playrix) `GameInfo.xml` icin Node.js + TypeScript backend.

## XML Engine (Python kaldirildi)

Eski Python scriptleri (`ts_codec.py`, `set_currency.py`, `set_level.py`,
`set_residents.py`, `discover.py`, `restore_township.py`) ve nufus patch'i
kaldirildi. Yalnizca **Altin (`money`) ve T-Cash (`moneyCash`)** icin
decode / encode / guncelleme mantigi TypeScript'e tasindi:

```
0x79 sarmalayici  ->  8 bayt baslik (LZ4 magic + XML boyutu)  ->  LZ4 blok  ->  XML
```

- `src/modules/xml/ts-codec.ts` — 0x79 + LZ4 blok / gzip decode ve encode.
  Orijinal Python algoritmasiyla bayt bayt dogrulandi; orijinal dosya boyutu
  (sifir dolgusu dahil) korunur.
- `src/modules/xml/resource-updater.ts` — `money`, `moneyCash` ve `moneyCash`
  dogrulama hash'i `GHash` guncellemesi. Satin almalar **mevcut degerin
  uzerine eklenir**; diger XML alanlari degismez.

32-bit isaretli tam sayi ust siniri: `2.147.483.647`.

## Mimari (madde 2)

```
src/
  config/env.ts                 ENV dogrulama
  infrastructure/
    database/mongo.ts            MongoDB + GridFS baglantisi ve indexler
    auth/                        JWT servisi ve Bearer middleware
    langueedu/                   ENV-only LangueEdu login + merkezi API istemcisi
  modules/
    xml/                         GameInfo.xml engine (codec + kaynak guncelleme)
    users/                       city/game profili (repository + service)
    game-files/                  GridFS streaming upload/download + history
    catalog/                     CATALOG_URL katalogu + paket/bonus/fiyat cozumleme
    resources/                   IResourceUpdater stratejileri (gold / tcash)
    payments/                    odeme kayitlari (madde 6-7)
    transactions/                idempotent islem durumu (madde 11)
  shared/                        hata ve HTTP yardimcilari
  container.ts                   bagimlilik enjeksiyonu (composition root)
  app.ts / server.ts             Express uygulamasi ve baslatma
```

Her modul kendi tip, repository ve service sinirina sahiptir; XML, kullanici,
odeme, paket ve dosya gecmisi birbirinden bagimsizdir.

## Paket Yonetimi (madde 5)

- Tek dogruluk kaynagi `CATALOG_URL` (ENV) ile okunan `catalog.json`'dur;
  backend sabit paket/fiyat tanimlamaz, 60 sn onbellek ve sema dogrulamasi yapar.
- `GET /api/catalog` ayni katalogu frontend'e sunar (public).
- `HttpCatalogService.resolvePurchase(packageId)` kategoriyi, `amount + bonus`
  toplamini ve `price`'i yalnizca katalogdan hesaplar; frontend yalnizca
  `packageId` gonderebilir.
- `IResourceUpdater` stratejileri: `GoldResourceUpdater` (`money`),
  `TCashResourceUpdater` (`moneyCash` + `GHash`). Yeni kategori eklemek icin
  yeni bir updater kaydetmek yeterlidir; siparis/odeme kodu degismez.

## Odeme (madde 7)

`POST /api/payments` — yalnizca `{ packageId, gameFileId, paymentToken? }`.
Butun miktar/bonus/fiyat/planCode backend'den gelir; `plan-code.map.ts` acik
eslemeyi tutar. Durum zinciri `PENDING -> PAYMENT_PROCESSING ->
PAYMENT_SUCCEEDED | FAILED` olup `payments` ve `transactions` koleksiyonlarinda
izlenir. `GET /api/payments` ve `GET /api/payments/:paymentId` gecmisi sunar.

## Odeme Sonrasi XML Guncelleme (madde 8)

Odeme backend'de `PAYMENT_SUCCEEDED` olarak dogrulandiktan sonra
`src/modules/xml/xml-update.processor.ts` 12 adimli zinciri calistirir:
GridFS stream -> gecici dosya -> `0x79/LZ4` decode -> `IResourceUpdater`
stratejisi ile **mevcut deger uzerine ekleme** -> orijinal dosya boyutunda
yeniden encode -> yeni GridFS dosyasi (`source: purchase`, `paymentId`).

Eski dosya ve gecmis kayitlari degistirilmez/silinmez. Durum zinciri
`... -> XML_PROCESSING -> COMPLETED` olur; XML hatasinda odeme tekrar
tahsilat yapilmadan yeniden denenebilir. Yanitta `targetGameFileId`,
`downloadUrl`, `currencyBefore` ve `currencyAfter` doner.

## XML Indirme (madde 9)

`GET /api/game-files/:fileId/download` — JWT + `userId` sahiplik kontrolu sonrasi
GridFS'ten stream ile indirir. Basliklar: `Content-Type: application/xml`,
`Content-Disposition: attachment; filename="GameInfo.xml"`,
`Cache-Control: private, no-store`. Baska kullanicinin indirme URL'si `404`
dondurur; GridFS icerigi kayipsa `404`, istemci baglantisi kesilirse stream
iptal edilir.

## Komutlar

```bash
npm install
npm run typecheck
npm test
npm run build
```
