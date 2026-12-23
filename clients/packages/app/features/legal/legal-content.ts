export const COMPANY = {
  name: 'Township Market',
  legalName: 'Township Market Dijital Hizmetler',
  email: 'destek@townshipmarket.com',
  phone: '+90 (216) 555 00 42',
  address: 'Caferağa Mah. Moda Cad. No: 27/4 Kadıköy / İstanbul',
  city: 'İstanbul',
  hours: 'Her gün 09:00 – 23:00',
}

export type LegalSection = { title: string; body: string[] }

export const ABOUT_SECTIONS: LegalSection[] = [
  {
    title: 'Biz Kimiz',
    body: [
      `${COMPANY.name}, dijital oyun içi kaynakların kullanıcı hesaplarına güvenli ve hızlı şekilde tanımlanmasını sağlayan bir çevrim içi satış platformudur.`,
      `Amacımız; satın alma sürecini şeffaf, anlaşılır ve güvenli hale getirerek kullanıcılarımıza sorunsuz bir deneyim sunmaktır.`,
    ],
  },
  {
    title: 'İletişim Bilgileri',
    body: [
      `Ticari Ünvan: ${COMPANY.legalName}`,
      `Adres: ${COMPANY.address}`,
      `E-posta: ${COMPANY.email}`,
      `Telefon: ${COMPANY.phone}`,
      `Çalışma Saatleri: ${COMPANY.hours}`,
    ],
  },
  {
    title: 'Hizmet Kapsamı',
    body: [
      'Platformumuz üzerinden sunulan ürünler dijital içerik niteliğindedir. Satın alınan dijital içerikler, ödemenin onaylanmasının ardından ilgili kullanıcı hesabına tanımlanır.',
      'Hizmetin kullanımı sırasında sağlanan bilgilerin doğruluğu kullanıcının sorumluluğundadır.',
    ],
  },
]

export const DISTANCE_SALES_SECTIONS: LegalSection[] = [
  {
    title: '1. Taraflar',
    body: [
      `İşbu Mesafeli Satış Sözleşmesi ("Sözleşme"), ${COMPANY.legalName} ("Satıcı") ile web sitesi üzerinden dijital ürün satın alan kişi ("Alıcı") arasında, aşağıda belirtilen hüküm ve koşullar çerçevesinde elektronik ortamda kurulmuştur.`,
      `Satıcı Adres: ${COMPANY.address} | E-posta: ${COMPANY.email} | Telefon: ${COMPANY.phone}`,
    ],
  },
  {
    title: '2. Konu',
    body: [
      'Sözleşmenin konusu, Alıcı\'nın Satıcı\'ya ait web sitesi üzerinden elektronik ortamda sipariş verdiği dijital içeriğin satışı ve teslimi ile tarafların hak ve yükümlülüklerinin belirlenmesidir.',
    ],
  },
  {
    title: '3. Ürün ve Ödeme Bilgileri',
    body: [
      'Ürün türü, miktarı, satış bedeli ve toplam ödeme tutarı sipariş/ödeme adımında Alıcı\'ya gösterildiği şekliyle geçerlidir.',
      'Ödeme, site üzerinde sunulan güvenli ödeme altyapısı üzerinden alınır. Kart bilgileri Satıcı tarafından saklanmaz.',
    ],
  },
  {
    title: '4. Teslimat',
    body: [
      'Dijital ürünler, ödemenin başarılı şekilde onaylanmasının ardından Alıcı tarafından belirtilen/bağlanan hesaba elektronik ortamda tanımlanır.',
      'Teslimatın gerçekleştirilebilmesi için Alıcı\'nın doğru hesap bilgisi sağlaması gerekmektedir.',
    ],
  },
  {
    title: '5. Cayma Hakkı ve İade',
    body: [
      'Dijital içerikler, ifasına başlandıktan sonra cayma hakkının istisnasına tabi olabilir. Cayma ve iade koşulları “Teslimat ve İade Şartları” sayfasında detaylandırılmıştır.',
    ],
  },
  {
    title: '6. Uyuşmazlıkların Çözümü',
    body: [
      'İşbu Sözleşme\'den doğabilecek uyuşmazlıklarda, Türkiye Cumhuriyeti mevzuatı uygulanır. Yetkili merciler, ilgili mevzuatta belirlenen tüketici hakem heyetleri ve tüketici mahkemeleridir.',
    ],
  },
]

export const PRE_INFO_SECTIONS: LegalSection[] = [
  {
    title: '1. Satıcı Bilgileri',
    body: [
      `Satıcı: ${COMPANY.legalName}`,
      `Adres: ${COMPANY.address}`,
      `E-posta: ${COMPANY.email} | Telefon: ${COMPANY.phone}`,
    ],
  },
  {
    title: '2. Ürünün Temel Nitelikleri',
    body: [
      'Satın alınan ürünler dijital oyun içi kaynak/ içerik niteliğindedir. Ürünün niteliği, miktarı, birim fiyatı ve toplam bedeli ödeme öncesi sipariş özetinde açıkça gösterilir.',
    ],
  },
  {
    title: '3. Ödeme ve Teslimat',
    body: [
      'Ödeme, güvenli ödeme altyapısı (iyzico) üzerinden kredi/banka kartı ile alınır.',
      'Dijital teslimat, ödemenin onaylanmasını takiben hesabınıza tanımlanarak gerçekleştirilir. Teslimat masrafı bulunmamaktadır.',
    ],
  },
  {
    title: '4. Cayma Hakkı',
    body: [
      'Elektronik ortamda anında ifa edilen hizmetler ve tüketiciye anında teslim edilen gayri maddi mallar kapsamında cayma hakkı istisnaları uygulanabilir. Detaylar Mesafeli Satış Sözleşmesi ve Teslimat/İade Şartları sayfalarında yer alır.',
    ],
  },
  {
    title: '5. Şikayet ve Başvuru',
    body: [
      `Her türlü soru ve şikayetiniz için ${COMPANY.email} adresi üzerinden bizimle iletişime geçebilirsiniz. Başvurular makul süre içinde yanıtlanır.`,
    ],
  },
]

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: '1. Veri Sorumlusu ve Kapsam',
    body: [
      `${COMPANY.legalName} olarak, web sitemizi kullanırken paylaştığınız kişisel verilerin gizliliğine önem veriyoruz. Bu metin, hangi verilerin hangi amaçlarla işlendiğini açıklamak için hazırlanmıştır.`,
      `İletişim: ${COMPANY.address} / ${COMPANY.email}`,
    ],
  },
  {
    title: '2. İşlenen Veriler',
    body: [
      'İşlem güvenliği ve siparişin tamamlanması kapsamında; hesap/etiket bilgisi, seçilen ürün ve ödeme işlem bilgileri, IP adresi ve cihaz bilgileri gibi teknik veriler işlenebilir.',
      'Kart numarası gibi hassas ödeme verileri doğrudan ödeme kuruluşu (iyzico) altyapısı tarafından işlenir; kart bilgileri sunucularımızda saklanmaz.',
    ],
  },
  {
    title: '3. İşleme Amaçları',
    body: [
      'Siparişin oluşturulması ve dijital teslimatın gerçekleştirilmesi, ödeme işlemlerinin yürütülmesi, müşteri desteği sağlanması, güvenliğin ve hizmet kalitesinin artırılması amaçlarıyla veri işlenir.',
    ],
  },
  {
    title: '4. Veri Aktarımı ve Saklama',
    body: [
      'Veriler; ödeme hizmetinin sağlanması için ödeme kuruluşu ile ve yasal yükümlülükler kapsamında yetkili kurumlarla sınırlı olarak paylaşılabilir.',
      'Veriler, ilgili mevzuatta öngörülen süreler boyunca saklanır ve süre sonunda silinir, yok edilir veya anonim hale getirilir.',
    ],
  },
  {
    title: '5. Haklarınız',
    body: [
      'İlgili mevzuat kapsamındaki başvuru haklarınızı kullanmak için bizimle iletişime geçebilirsiniz. Talepleriniz mevzuata uygun şekilde değerlendirilir.',
    ],
  },
]

export const DELIVERY_REFUND_SECTIONS: LegalSection[] = [
  {
    title: '1. Teslimat Şekli',
    body: [
      'Satın alınan dijital ürünler fiziksel kargo ile gönderilmez. Ödeme onayının ardından ürün, sipariş sırasında bağlı/doğrulanmış hesaba elektronik olarak tanımlanır.',
    ],
  },
  {
    title: '2. Teslimat Süresi',
    body: [
      'Teslimat genellikle ödeme onayı sonrası kısa süre içinde otomatik olarak gerçekleşir. Teknik yoğunluk veya doğrulama gerektiren hallerde teslimat süresi uzayabilir; bu durumda destek ekibimiz bilgilendirme yapar.',
    ],
  },
  {
    title: '3. İade Koşulları',
    body: [
      'Dijital içerik hesabınıza tanımlandıktan sonra ürünün niteliği gereği iade mümkün olmayabilir. Ancak hatalı/eksik teslimat, mükerrer tahsilat veya teknik sorun kaynaklı teslim edilemeyen siparişlerde inceleme yapılarak iade veya telafi sağlanır.',
    ],
  },
  {
    title: '4. Başvuru',
    body: [
      `İade ve teslimat sorunları için sipariş numaranızla birlikte ${COMPANY.email} adresine yazabilirsiniz. Başvurular kayıtlar üzerinden incelenir ve sonuç hakkında bilgilendirme yapılır.`,
    ],
  },
]

export const COOKIE_POLICY_SECTIONS: LegalSection[] = [
  {
    title: '1. Çerez Nedir',
    body: [
      'Çerezler, ziyaret ettiğiniz web siteleri tarafından tarayıcınıza kaydedilen küçük metin dosyalarıdır. Site deneyiminin iyileştirilmesi, güvenliğin sağlanması ve tercihlerin hatırlanması için kullanılır.',
    ],
  },
  {
    title: '2. Kullanılan Çerez Türleri',
    body: [
      'Zorunlu Çerezler: Sitenin çalışması ve güvenli işlem akışı için gereklidir.',
      'Analitik Çerezler: Site kullanımının ölçülmesi ve performansın iyileştirilmesi için kullanılır (izniniz dahilinde).',
      'Pazarlama Çerezleri: İlgi alanına yönelik içerik/sunum için kullanılabilir (izniniz dahilinde).',
    ],
  },
  {
    title: '3. Çerez Tercihlerinizi Yönetme',
    body: [
      'Zorunlu olmayan çerezleri “Çerez Ayarları” sayfasından dilediğiniz zaman açıp kapatabilirsiniz. Tarayıcı ayarlarınızdan da çerezleri silebilir veya engelleyebilirsiniz; bu durumda bazı site işlevleri etkilenebilir.',
    ],
  },
]
