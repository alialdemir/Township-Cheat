# Township GameInfo XML Yönetimi, Kullanıcı Sistemi ve Ödeme Entegrasyonu

## 1. Projenin Amacı

Mevcut projede Township oyununa ait `GameInfo.xml` dosyasını decode eden, XML içeriğini değiştiren ve tekrar encode eden çalışan bir Python kodu bulunmaktadır.

İlk olarak mevcut Python kodunu analiz et. Kod içerisinde yalnızca **altın (Gold) ve nakit (T-Cash) miktarlarını değiştirmek için gerekli olan XML decode, encode ve güncelleme işlemleri** kalacak şekilde sadeleştirme yap.

Diğer kaynak değiştirme, hile, XP, nüfus, joker veya benzeri işlevleri tamamen kaldır.

Mevcut çalışan decode/encode algoritmasını bozma. Özellikle `0x79` wrapper, gzip ve XML dönüşüm mantığını koru.

Projenin devamında bu Python kodunu, Next.js + Tamagui frontend ile kullanılabilecek bağımsız bir backend API sistemine dönüştür.

---

## 2. Teknoloji ve Mimari

Aşağıdaki mimariyi kullan:

- **Frontend:** Next.js + Tamagui (mevcut proje)
- **Backend API:** Node.js + TypeScript
- **XML Engine:** Python
- **Database:** MongoDB
- **Authentication:** JWT
- **Payment:** LangueEdu API
- **Configuration:** Environment Variables
- **Package Management:** Mevcut Node.js proje standartları

Backend kodları `/backend` klasörü altında bulunmalı.

Python kodları da `/backend/python` altında tutulmalı.

Node.js backend, Python XML engine ile kontrollü şekilde iletişim kurmalı. Python işlemlerini HTTP üzerinden veya güvenli bir subprocess katmanı üzerinden çalıştırabilirsin. Gereksiz mikroservis karmaşıklığı oluşturma.
Python kodları node js çevrilip projeden kaldırılacak python olmayacak.

Mimari SOLID, Clean Architecture ve Separation of Concerns prensiplerine uygun olmalı.

XML işleme, kullanıcı yönetimi, ödeme, paket yönetimi ve dosya geçmişi birbirinden bağımsız servisler olmalı.

---

## 3. GameInfo.xml Dosyası ile Giriş (Authentication)

Mevcut Python kodundaki sabit XML dosya yolu kullanımını tamamen kaldır.

Artık kullanıcı bilgisayarındaki dosya yolunu backend içerisinde sabit olarak tanımlama.

Kullanıcı frontend üzerinden kendi `GameInfo.xml` dosyasını yükleyecek.

Bu işlem bir login işlemi gibi çalışmalı.

### İşleyiş

1. Kullanıcı frontend üzerinden yalnızca `.xml` uzantılı `GameInfo.xml` dosyasını yükler.
2. Backend dosyanın gerçekten XML olduğunu doğrular.
3. Node engine dosyayı decode eder.
4. Decode edilen XML içerisinden aşağıdaki kullanıcı bilgilerini çıkarır:

| XML Alanı | Açıklama |
|---|---|
| `cityId` | Şehir ID |
| `gameId` | Oyun ID |
| `townName` | Kasaba adı |
| `clanName` | Klan adı |
| `clanId` | Klan ID |

5. Bu bilgiler MongoDB içerisinde kullanıcı/şehir profili olarak kaydedilir.
6. Kullanıcıya ait bilgiler üzerinden JWT token oluşturulur.
7. JWT token frontend'e döndürülür.

### Önemli

- Kullanıcı adı ve şifre istenmeyecek.
- Kimlik doğrulama GameInfo.xml üzerinden yapılacak.
- JWT içerisinde gereksiz XML verileri bulunmayacak.
- Token süresi ENV üzerinden yönetilebilmeli.
- Her şehir için benzersiz bir kimlik kullanılmalı.
- `cityId` ve `gameId` üzerinden kullanıcı/şehir eşleştirmesi yapılmalı.
- XML içerisinde zorunlu alanlar bulunmuyorsa authentication başarısız olmalı.

JWT, dosyanın gerçekten ilgili kullanıcıya ait olduğunu tek başına kanıtlamaz. Bu nedenle mevcut XML doğrulama mekanizmasını ve dosya bütünlüğü kontrollerini kullan; güvenlik sınırlarını açıkça belgele.

---

## 4. MongoDB Veri Modeli ve XML History

MongoDB connection string ENV dosyasından okunmalı.

Örnek:

```env
MONGODB_URI=mongodb+srv://...
MONGODB_DATABASE=township
```

Kullanıcı/şehir koleksiyonunda aşağıdaki bilgiler tutulmalı:

```json
{
  "cityId": "123456",
  "gameId": "987654",
  "townName": "Ali's Town",
  "clanName": "Example Clan",
  "clanId": "123",
  "createdAt": "ISO_DATE",
  "updatedAt": "ISO_DATE"
}
```

### XML Dosya Geçmişi

Her başarılı XML yüklemesinde dosya geçmişi oluşturulmalı.

Önemli kurallar:

- Aynı `cityId` ve `gameId` ile yeni XML yüklendiğinde yeni kayıt oluşturulmalı.
- Eski XML kesinlikle silinmemeli veya üzerine yazılmamalı.
- Her XML versiyonu ayrı bir history kaydı olmalı.
- Her dosya için benzersiz bir ID oluşturulmalı.
- Dosyanın oluşturulma tarihi, boyutu ve hash değeri tutulmalı.
- Kullanıcının önceki XML dosyalarına erişebilmesi sağlanmalı.

Önerilen koleksiyonlar:

- `users`: Şehir ve kullanıcı bilgileri.
- `game_files`: XML dosyalarının geçmişi ve dosya metadata bilgileri.
- `payments`: Ödeme kayıtları.
- `transactions`: Ödeme ve XML güncelleme işlemlerinin takibi.

XML dosyalarının binary içeriğini MongoDB GridFS üzerinden sakla. Böylece büyük dosyalar için güvenli ve ölçeklenebilir bir yapı oluşturulabilir.

### Dosya Boyutu

- Normal XML dosya boyutu yaklaşık 400 KB.
- Maksimum kabul edilecek dosya boyutu: **1 GB**.
- Backend, reverse proxy ve upload katmanında aynı limit uygulanmalı.
- Dosya boyutunu belleğe tamamen yüklemek yerine streaming yaklaşımını tercih et.
- Yükleme sırasında dosya boyutu ve gerçek içerik doğrulaması yap.

Yalnızca XML kabul edilmeli. ZIP, GZIP veya başka dosya türlerini doğrudan kullanıcı upload formatı olarak kabul etme. GZIP işlemi yalnızca XML engine'in kendi decode algoritmasının içerisinde kullanılmalı.

---

## 5. Paket Yönetimi

Paket bilgileri backend içerisinde sabit olarak tanımlanmamalı.

Tüm paketler aşağıdaki endpointden okunmalı endpoint env den gelmeli: 

```text
http:localhost:3000/data/catalog.json
```

Bu dosya frontend tarafından gösterilecek paketlerin de tek doğruluk kaynağı olmalı.

Backend, satın alma işlemi sırasında paketleri bu dosyadan okumalı ve doğrulamalı.

### Önemli Güvenlik Kuralı

Frontend'den hiçbir zaman miktar, fiyat, bonus veya güncellenecek XML değeri kabul edilmemeli.

Frontend yalnızca `packageId` gönderebilir.

Backend:

1. İlgili paketi `catalog.json` içerisinden bulmalı.
2. Paket kategorisini belirlemeli.
3. Paket miktarını ve bonusunu backend tarafından hesaplamalı.
4. Ödeme tutarını katalogdan almalı.
5. XML'e uygulanacak miktarı backend belirlemeli.

Kullanıcı isteğiyle katalog dışı miktar veya fiyat belirlenememeli.

### Katalog Yapısı

Mevcut JSON formatını destekle:

```json
{
  "categories": [
    {
      "id": "gold",
      "name": "Altın",
      "icon": "Coins",
      "eyebrow": "Altın Paketleri",
      "unitLabel": "1.000 Altın · ₺1,90",
      "unitRatePer1000": 1.9,
      "defaultCustom": 1000,
      "min": 500,
      "max": 500000,
      "step": 500,
      "quickSteps": [500, 1000, 5000, 10000],
      "packages": [
        {
          "id": "gold-1",
          "title": "Başlangıç Kesesi",
          "amount": 10000,
          "bonus": "+500 Bonus Altın",
          "price": 19.9,
          "badge": "Başlangıç"
        }
      ]
    }
  ]
}
```

Yukarıdaki yapı örnektir. Mevcut `catalog.json` dosyasındaki bütün kategorileri ve paketleri koru.

### Gelecekte Genişletilebilirlik

Şu an iki kategori bulunuyor:

- `gold`: Altın
- `tcash`: Nakit

Ancak ileride yeni kategoriler eklenebilir.

Bu nedenle kategoriye göre XML güncelleme işlemlerini birbirinden ayır.

Örneğin:

```text
IResourceUpdater
    GoldResourceUpdater
    TCashResourceUpdater
```

Yeni bir kategori eklendiğinde mevcut ödeme ve sipariş altyapısını değiştirmek gerekmemeli.

Her kategori kendi XML güncelleme stratejisini uygulamalı.

---

## 6. LangueEdu Authentication Entegrasyonu

Ödeme işlemlerinden önce LangueEdu API üzerinden backend authentication gerçekleştirilmesi gerekiyor.

LangueEdu API kullanıcı adı ve şifresi yalnızca ENV üzerinden okunmalı.

Örnek ENV:

```env
LANGUEEDU_API_BASE_URL=https://api.langueedu.com
LANGUEEDU_USERNAME=alialdemir
LANGUEEDU_PASSWORD=YOUR_PASSWORD
LANGUEEDU_CLIENT_ID=langueedu-web
```

### Login Endpoint

```http
POST https://api.langueedu.com/api/Auth/login
```

Headers:

```http
x-learned-language: en
accept-language: en
Content-Type: application/json
```

Body:

```json
{
  "username": "ENV_USERNAME",
  "password": "ENV_PASSWORD",
  "clientId": "langueedu-web"
}
```

API'den dönen authentication token backend içerisinde güvenli şekilde saklanmalı ve ödeme isteğinde kullanılmalı.

### Önemli Güvenlik Gereksinimi

- LangueEdu API adresi ve authentication bilgileri frontend'e kesinlikle gönderilmemeli.
- API çağrıları yalnızca Node.js backend üzerinden yapılmalı.
- Token, password ve diğer secret bilgiler loglanmamalı.
- Token süresi dolduğunda yeniden authentication yapılmalı.
- Gereksiz login isteklerinden kaçınılmalı.
- Backend API istemcisi merkezi bir servis üzerinden yönetilmeli.

---

## 7. Ödeme Sistemi

Kullanıcı frontend üzerinden bir paket seçtiğinde ödeme süreci başlatılmalı.

Frontend'den gelecek örnek istek:

```json
{
  "packageId": "gold-1",
  "gameFileId": "FILE_ID"
}
```

Frontend aşağıdaki alanları kesinlikle gönderememeli:

- amount
- bonus
- price
- currency
- planCode
- XML içerisinde güncellenecek değer
- Ödeme tutarı

Bunların tamamı backend tarafından belirlenmeli.

### LangueEdu Payment Endpoint

```http
POST https://api.langueedu.com/api/Payments
```

Headers:

```http
x-learned-language: en
accept-language: en
Content-Type: application/json
Authorization: YOUR_SECRET_TOKEN
```

Body:

```json
{
  "planCode": "BACKEND_PACKAGE_PLAN_CODE",
  "seatCount": 1,
  "currency": null,
  "idempotencyKey": "UNIQUE_TRANSACTION_KEY",
  "cardHolderName": "CARD_HOLDER",
  "cardNumber": "CARD_NUMBER",
  "expireYear": "2028",
  "expireMonth": "12",
  "cvc": "123"
}
```

Not: Ödeme API'sinin gerçek kart alanları, planCode eşlemesi, token formatı ve response şeması mevcut entegrasyon sözleşmesine göre doğrulanmalı. Katalogdaki `packageId` ile LangueEdu `planCode` arasında açık bir mapping oluştur.

Kart bilgilerini kalıcı olarak MongoDB'de saklama, loglama veya history içerisine yazma. Mümkünse PCI uyumlu hosted payment/tokenization akışını tercih et. Kart verilerinin backend'den geçirilmesi zorunluysa kapsamı ve güvenlik gereksinimlerini ayrıca değerlendir.

### Ödeme Güvenliği

- Ödeme başarılı olmadan XML kesinlikle güncellenmemeli.
- Ödeme sonucu backend tarafından doğrulanmalı.
- İstemciden gelen başarılı ödeme bilgisine güvenilmemeli.
- Her işlem için benzersiz `idempotencyKey` oluşturulmalı.
- Aynı siparişin tekrar gönderilmesi ikinci kez tahsilata yol açmamalı.
- Başarısız ödemeler history içerisinde tutulmalı.
- Ödeme işlemleri MongoDB üzerinde takip edilmeli.

---

## 8. Ödeme Başarılı Olduktan Sonra XML Güncelleme

Ödeme başarılı olduğunda aşağıdaki işlem zinciri uygulanmalı:

1. İlgili kullanıcı ve XML dosyası doğrulanmalı.
2. `packageId` üzerinden katalogdan paket bulunmalı.
3. Paketin kategorisi belirlenmeli.
4. Paketin miktarı ve bonusu hesaplanmalı.
5. İlgili kategoriye ait XML updater çalıştırılmalı.
6. Mevcut XML decode edilmeli.
7. Yalnızca ilgili kaynak alanı güncellenmeli. Ve mevcut değerin üzerine eklenmeli yani 100 altın var diyelim 10000 altın veya para aldım xml de 10100 olmalı.
8. XML tekrar encode edilmeli.
9. Yeni dosya oluşturulmalı.
10. Yeni dosya MongoDB GridFS üzerinde saklanmalı.
11. Eski dosya ve geçmiş kayıtları korunmalı.
12. İşlem tamamlandığında yeni dosyanın indirme bilgileri frontend'e dönülmeli.

### XML Güncelleme Stratejisi

Örneğin:

```text
ResourceUpdater
    ├── GoldUpdater
    ├── TCashUpdater
    └── FutureResourceUpdater
```

Her updater kendi kaynak alanını güncellemeli.

Gold satın alındığında yalnızca altın miktarı güncellenmeli.

T-Cash satın alındığında yalnızca nakit miktarı güncellenmeli.

Diğer XML alanları korunmalı.

XML güncelleme işlemi sırasında mevcut dosyanın diğer tüm verilerinin bozulmadığından emin ol.

Bonus miktarları da katalogdaki paket tanımından güvenli şekilde hesaplanmalı.

---

## 9. XML İndirme API'si

XML dosyası başarıyla güncellendikten sonra frontend'e bir indirme URL'si dönülmeli.

Ayrıca ayrı bir endpoint üzerinden dosya indirilebilmeli.

Örnek:

```http
GET /api/game-files/:fileId/download
```

Bu endpoint:

- JWT doğrulaması yapmalı.
- Dosyanın ilgili kullanıcıya ait olduğunu kontrol etmeli.
- MongoDB GridFS üzerinden dosyayı okumalı.
- `application/xml` Content-Type ile indirme sağlamalı.
- `Content-Disposition: attachment` başlığı göndermeli.
- Dosya adını `GameInfo.xml` olarak belirlemeli.

İndirme URL'si başka kullanıcılar tarafından kullanılamamalı.

---

## 10. Önerilen API Endpoint'leri

| Method | Endpoint | Açıklama |
|---|---|---|
| POST | `/api/auth/game-file` | XML yükleyerek giriş |
| GET | `/api/auth/me` | Giriş yapan kullanıcı bilgileri |
| GET | `/api/catalog` | Paket ve kategori listesi |
| GET | `/api/game-files` | Kullanıcının XML geçmişi |
| GET | `/api/game-files/:fileId` | XML dosyası detayları |
| GET | `/api/game-files/:fileId/download` | XML indirme |
| POST | `/api/payments` | Paket satın alma |
| GET | `/api/payments` | Ödeme geçmişi |
| GET | `/api/payments/:paymentId` | Ödeme detayları |

Bunlar önerilen endpoint isimleridir. Mevcut proje yapısına göre REST standartlarına uygun şekilde düzenleyebilirsin.

---

## 11. Ödeme ve XML İşlemlerinin Güvenilirliği

Ödeme başarılı olduktan sonra XML güncelleme işleminin yarıda kalması gibi durumları mutlaka ele al.

Önerilen işlem durumları:

```text
PENDING
PAYMENT_PROCESSING
PAYMENT_SUCCEEDED
XML_PROCESSING
COMPLETED
FAILED
```

Özellikle:

- Ödeme başarılı fakat XML güncellenememişse işlem kaybolmamalı.
- Başarısız XML işlemi tekrar denenebilmeli.
- Aynı ödeme ikinci kez tahsil edilmemeli.
- Dosya history kayıtları korunmalı.
- İşlem adımları loglanmalı.
- Gerekirse arka plan job mekanizması kullanılmalı.

Ödeme ile dosya üretimi arasında tutarlılığı sağlamak için idempotent bir sipariş/transaction mekanizması oluştur.

---

## 12. Environment Variables

Tüm hassas bilgiler ENV üzerinden okunmalı.

Örnek `.env.example`:

```env
NODE_ENV=development
PORT=4000

MONGODB_URI=
MONGODB_DATABASE=township

JWT_SECRET=
JWT_EXPIRES_IN=7d

LANGUEEDU_API_BASE_URL=https://api.langueedu.com
LANGUEEDU_USERNAME=
LANGUEEDU_PASSWORD=
LANGUEEDU_CLIENT_ID=lang