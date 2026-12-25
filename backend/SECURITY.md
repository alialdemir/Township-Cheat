# Guvenlik Sinirlari ve Dogrulamalar

## 7. Madde — Odeme Guvenligi

- `POST /api/payments` istegi **yalnizca** `packageId`, `gameFileId` ve opsiyonel
  `paymentToken` kabul eder. `amount`, `bonus`, `price`, `currency`, `planCode`,
  XML alanlari ve ham kart bilgileri (`cardNumber`, `cvc`, `cardHolderName`,
  `expireYear`, `expireMonth`) `400 FORBIDDEN_FIELD` ile reddedilir.
- `packageId -> planCode` eşlemesi backend-only `src/modules/payments/plan-code.map.ts`
  icinde acikca tanimlidir; katalogdaki her paket icin zorunludur (eksikse fail-closed).
- Her siparis icin sunucu uretimi, benzersiz `idempotencyKey` (kullanici +
  kaynak dosya + paket + deneme) kullanilir; ayni siparisin tekrari ikinci
  tahsilata yol acmaz. Basarisiz odemeler history'de `FAILED` olarak tutulur ve
  yeni deneme farkli bir key ile yapilir.
- **Kart verisi siniri:** PCI kapsamini buyutmemek icin backend ham PAN/CVC
  kabul etmez, saklamaz ve loglamaz. LangueEdu'ya yalnizca PCI-uyumlu hosted
  tokenization'dan gelen opak `paymentToken` iletilir. LangueEdu sozlesmesinde
  zorunlu kart alanlari oldugu kesinlesirse, bu kapsam ayrica degerlendirilip
  yalnizca `payment-gateway.ts` adaptori degistirilmelidir.
- Odeme basarisi **backend tarafindan** `verifyPaymentResponse` ile dogrulanir;
  belirsiz/bos yanit `UNVERIFIED_RESPONSE` sayilarak basarisiz kabul edilir.
  İstemciden gelen "odeme basarili" bilgisine guvenilmez; odeme onaylanmadan
  XML guncellenmez.
- Odeme kayitlarinda dosya sahipligi (`userId`) ve `cityId`/`gameId` eslesmesi
  kontrol edilir; hata mesajlarina provider yanit body'si yazilmaz.
- XML guncellemesi yalnizca `PAYMENT_SUCCEEDED` sonrasi baslar; kaynak dosya
  GridFS'ten userId ile okunur, gecici dosya `finally` icinde silinir ve yeni
  dosya ayri bir GridFS nesnesi olarak yazilir (eski dosya/history dokunulmaz).
  XML islemi basarisiz olursa odeme `PAYMENT_SUCCEEDED` kalir, islem `FAILED`
  olarak kaydedilir ve yeniden deneme ikinci tahsilata yol acmaz.

## 9. Madde — XML Indirme

- `GET /api/game-files/:fileId/download` JWT gerektirir ve yalnizca
  `file.userId === req.auth.sub` ise GridFS stream'ini acar; baska kullanici
  icin `404` (varlik bilgisi sizmaz).
- `Cache-Control: private, no-store` ile proxy/tarayici onbelleğinde baska
  kullanicilara ulasimi engellenir. Dosya adi sabit `GameInfo.xml`,
  `Content-Disposition: attachment` ile force-download yapilir.

## 6. Madde — LangueEdu Authentication

- `LANGUEEDU_API_BASE_URL`, `LANGUEEDU_USERNAME`, `LANGUEEDU_PASSWORD` ve
  `LANGUEEDU_CLIENT_ID` **yalnizca ENV** üzerinden okunur (`src/config/env.ts`).
- Tum LangueEdu cagrilari tek bir merkezi istemciden gecer:
  `src/infrastructure/langueedu/langueedu-auth.ts` (token yonetimi) ve
  `langueedu-api-client.ts` (HTTP).
- Login: `POST /api/Auth/login`, basliklar `x-learned-language: en`,
  `accept-language: en`, `Content-Type: application/json`; body
  `{ username, password, clientId }`.
- Token yalnizca backend belleğinde tutulur; **frontend'e asla gonderilmez**,
  loglanmaz veya hata mesajlarina yazilmaz (hata yanitinin body'si de
  loglanmaz, cunki secret yansitabilir).
- Sure dolmadan (`REFRESH_MARGIN_MS = 60 sn`) yenileme yapilir; eszamanli
  cagrilarda tek login (single-flight) guarantee edilir; gereksiz login
  isteklerinden kacinilir. `401` durumunda token sifirlanip bir kez yeniden
  login yapilir.

## 3. Madde — GameInfo.xml ile Authentication

**Kimlik dogrulama modeli:** Kullanici adi / sifre yoktur. Giris, kullanicinin
kendi `GameInfo.xml` dosyasini yuklemesiyle yapilir. Backend dosyayi cozer,
`cityId` + `gameId` + `townName` cikarir, `users` koleksiyonunda
`cityId + gameId` benzersiz anahtariyla profili kaydeder ve JWT uretir.

### Onemli guvenlik siniri

> **JWT, dosyanin gercekten ilgili oyuncuya ait oldugunu tek basina kanitlamaz.**
> `0x79` sarmalayicisi ve LZ4/gzip istemci tarafi veri korumasi/obfuskasyondur,
> kriptografik imza degildir. `cityId` ve `gameId` degerlerini bilen veya
> bunlari iceren bir `GameInfo.xml` dosyasini elde eden biri bu dosyayi yukleyip
> o sehir icin token alabilir. Bu nedenle JWT yalnizca **oturum** tanimlayicidir;
> mulkiyet ve yetki kontrolu her istekte `cityId + gameId` ve dosya sahipligi
> (`userId`) uzerinden yapilir.

### Backend'de uygulanan kontroller

1. **Dosya turu:** Yalnizca `.xml` uzantisi, `multipart/form-data` `file` alani.
   ZIP/GZIP/diger formatlar dogrudan upload olarak reddedilir; gzip yalnizca
   codec'in kendi decode algoritmasi icinde kabul edilir.
2. **Boyut:** 1 GB ust siniri, stream uzerinde olculur (bellege tam yuklenmez).
3. **Cozme ve butunluk:** `0x79` basligi, hash tablosu ve `size` kontrolu;
   LZ4 magic + acilmamis boyut veya gzip fallback; `<root>` / `<Global>`
   yapisal kontrolu.
4. **Zorunlu alanlar:** `cityId`, `gameId` (`[A-Za-z0-9_-]`) ve `townName`
   eksikse authentication basarisiz olur. Klan alanlari (`MyClanId`,
   `<MyClan name>`) oyuncu klansiz ise bos olabilir ve `null` kaydedilir.
5. **Kaynak butunlugu:** `money` / `moneyCash` / `GHash` 32-bit sinirinda
   tutulur; `moneyCash` degistiginde oyunun bekledigi `GHash` yeniden hesaplanir.
6. **Token:** JWT icinde yalniza `sub`, `cityId`, `gameId` ve süre bilgisi vardir;
   XML verisi, dosya icerigi veya hassas alan bulunmaz. Sure `JWT_EXPIRES_IN`
   ENV'den okunur.

### Kalan riskler / oneriler

- Uretimde HTTPS zorunludur; upload ve indirme endpoint'lerinde rate limiting
  ve anti-abuse onerilir.
- Cok yuksek (1 GB) dosyalarda decode adimiBuffer gerektirir; normal dosya
  ~400 KB'dir.
- Oyun sunucusuyla senkronizasyon varsa, sunucu tarafi gercek para/sehir
  durumu dogrulanmadigi surece istemci kaydi tek dogruluk kaynagi olamaz.
