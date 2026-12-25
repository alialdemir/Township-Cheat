Mevcut Township satış sistemine **Kupon ve İndirim Kodu Yönetimi** özelliği ekle.

Sistem, farklı hedef kitlelere yönelik yüzde bazlı indirim kampanyaları oluşturmayı desteklemeli. Klasik kupon kodu mantığında çalışmalı ancak kullanıcı ve klan ID üzerinden de otomatik uygulanabilmeli.

### 1. İndirim Türleri

Üç farklı indirim türü desteklenmeli:

**A. Klan Bazlı İndirim**

- Bir Clan ID için indirim kampanyası oluşturulabilmeli.
- Örneğin: Belirlenen klana üye olan ilk 30 kişi %20 indirim kazanabilmeli.
- Aynı klan için toplam kaç kişinin indirimden yararlanabileceği belirlenebilmeli.
- Kullanıcı, Clan ID üzerinden kontrol edilmeli.

**B. Kullanıcıya Özel İndirim**

- Belirli bir User ID için kişisel indirim tanımlanabilmeli.
- Örneğin: `User ID: 123456` için %15 ilk alışveriş indirimi.
- Sadece tanımlanan kullanıcı bu indirimden yararlanabilmeli.

**C. Genel İndirim Kampanyası**

- Herhangi bir klan veya kullanıcı kısıtlaması olmadan genel kampanya oluşturulabilmeli.
- Örneğin: İlk 30 kullanıcıya %20 indirim.
- Belirlenen kullanım limiti dolduğunda kampanya otomatik olarak sona ermeli.

### 2. Kampanya Ayarları

Her indirim kampanyasında aşağıdaki alanlar bulunmalı:

- Kampanya adı
- İndirim türü (Klan / Kullanıcı / Genel)
- İndirim oranı (%)
- Kullanım limiti (Örneğin 30 kişi)
- Başlangıç tarihi ve saati
- Bitiş tarihi ve saati
- Aktif / Pasif durumu
- Açıklama (Opsiyonel)

### 3. Kullanım Kuralları

- Her kullanıcı bir kampanyadan yalnızca **1 kez** yararlanabilmeli.
- Bir kullanıcı aynı kampanyayı tekrar kullanamamalı.
- Kampanya başlangıç tarihinden önce kullanılamamalı.
- Bitiş tarihinden sonra kullanılamamalı.
- Kullanım limiti dolduğunda yeni kullanımlara kapatılmalı.
- İndirim hakkı, ödeme başarılı olduğunda kullanılmış olarak işaretlenmeli. Başarısız veya iptal edilen ödemeler kullanım hakkını tüketmemeli.
- Aynı kullanıcı birden fazla kampanyaya uygunsa aynı alışverişte birden fazla indirim birleştirilmemeli.

### 4. Yönetim Paneli

Mevcut admin paneline bir kampanya yönetim alanı ekle.

Bu alanda:

- Yeni kampanya oluşturma
- Kampanyaları listeleme
- Kampanya düzenleme ve pasife alma
- Toplam kullanım / kalan kullanım sayısını görüntüleme
- Kampanyadan yararlanan kullanıcıları listeleme
- Kullanıcı ID, Clan ID ve ödeme bilgilerini görüntüleme

### 5. Ödeme Entegrasyonu

Mevcut ödeme sistemine entegre edilmeli.

Ödeme sırasında:

- Kullanıcının User ID ve Clan ID bilgileri kontrol edilmeli.
- Uygun aktif kampanya otomatik tespit edilmeli.
- İndirim oranı ve indirimli tutar hesaplanmalı.
- Ödeme başarılı olduğunda kampanya kullanımı kaydedilmeli.
- İndirimli tutar, normal tutar ve uygulanan kampanya bilgisi ödeme kaydında saklanmalı.

### 6. Önemli Teknik Gereksinimler

- Kullanım limitleri eş zamanlı ödeme işlemlerinde aşılmamalı (atomic işlem / transaction).
- Aynı kullanıcıya aynı kampanyanın iki kez uygulanması veritabanı seviyesinde de engellenmeli.
- Kampanya kullanım kayıtları ve ödeme kayıtları MongoDB üzerinde saklanmalı.
- İndirim hesaplaması frontend'e bırakılmamalı, backend tarafında doğrulanmalı.

**Önemli:** Mevcut proje mimarisini ve ödeme akışını incele. Gereksiz yeni modüller veya karmaşık bir kupon altyapısı oluşturma. Mevcut yapıya en az müdahaleyle bu özellikleri entegre et. Mevcut ödeme sistemi ve veri modelleriyle uyumlu çalışmasını sağla.
