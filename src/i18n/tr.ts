import type { BaseDictionary } from "./types";

export const tr: BaseDictionary = {
  meta: {
    title: "Kumbi – iPhone ve Apple Watch için Harcama Takibi ve Bütçe",
    description:
      "“kahve 85” yaz, banka SMS'ini yapıştır ya da ekstreni yükle: Kumbi hepsini iPhone'unda kaydeder. Bütçe, limitler, raporlar ve abonelikler. Banka girişi yok, reklam yok.",
  },
  nav: {
    features: "Özellikler",
    automation: "Otomasyon",
    privacy: "Gizlilik",
    pro: "Pro",
    faq: "SSS",
    download: "İndir",
    language: "Dil",
    menu: "Menü",
    skip: "İçeriğe geç",
  },
  appStore: { small: "Hemen indir", large: "App Store" },
  footer: {
    tagline: "iPhone ve Apple Watch için sade ve gizli bütçe takibi.",
    product: "Ürün",
    legal: "Yasal",
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Koşulları",
    support: "Destek",
    rights: "Tüm hakları saklıdır.",
  },
  legal: {
    updated: "Son güncelleme: 29 Aralık 2026",
    back: "Ana sayfaya dön",
    privacyTitle: "Gizlilik Politikası",
    privacyIntro:
      "Bu politika, Arda Sentürk tarafından geliştirilen iPhone ve Apple Watch uygulaması Kumbi'nin (eski adıyla Finly; “Kumbi”, “uygulama”) bilgilerini nasıl ele aldığını açıklar. Kısaca: Kumbi kişisel verilerini toplamaz.",
    privacySections: [
      { title: "1. Topladığımız veriler", paragraphs: ["Kişisel verilerini toplamayız. Kullanıcı hesabı, reklam ve izleme yoktur; uygulamada oluşturduğun kayıtlar, bütçeler, hedefler, kategoriler, notlar, banka mesajları, ekstreler veya başka hiçbir içerik bize ulaşmaz.", "Hangi özelliklerin kullanıldığını anlamak için Kumbi, AB'de saklanan anonim kullanım istatistiklerini Mixpanel'e gönderir: bir işlemin adı (ör. “ekstre içe aktarıldı” veya “Pro ekranı gösterildi”), “gider” ya da “PDF” gibi genel etiketler, sayılar, uygulama sürümü ve Pro'nun etkin olup olmadığı. Bunlar uygulama yüklendiğinde oluşturulan rastgele bir kimliğe bağlıdır; bu kimlik Apple Hesabın, cihazın veya reklam kimliğin değildir ve uygulamayı yeniden yüklediğinde sıfırlanır. Tutar, başlık, işyeri, mesaj, dosya, cihaz modeli, işletim sistemi veya konum gönderilmez; Mixpanel'den IP adresinden konum çıkarmaması istenir. İstatistikler kimliğinle ilişkilendirilmez ve reklam ya da izleme için kullanılmaz.", "Bunu istediğin zaman Ayarlar › Güvenlik › Anonim kullanım verisi paylaş bölümünden kapatabilirsin. Kapattığında kimlik ve henüz gönderilmemiş istatistikler de silinir."] },
      { title: "2. Cihazında saklanan veriler", paragraphs: ["Girdiğin her şey iPhone'unda yerel olarak saklanır; Apple Watch uygulamasını kullanırsan iPhone'un ile saatin arasında doğrudan aktarılır. Tüm verileri istediğin zaman uygulamadan ya da uygulamayı silerek silebilirsin."] },
      { title: "3. iCloud eşitleme ve aile paylaşımı (isteğe bağlı)", paragraphs: ["iCloud eşitlemeyi açarsan verilerin Apple'ın sağladığı özel iCloud veritabanında saklanır. Sadece Apple Hesabın ile giriş yapılmış cihazlar okuyabilir; geliştiricinin erişimi yoktur.", "Aile paylaşımını kullanırsan paylaşmayı seçtiğin kayıtlar ve hedefler iCloud'unda saklanır ve davet ettiğin kişiler tarafından görülebilir. Paylaşımı istediğin zaman durdurabilirsin. iCloud için Apple'ın gizlilik politikası geçerlidir."] },
      { title: "4. Döviz kurları", paragraphs: ["Para birimlerini çevirmek için Kumbi, Avrupa Merkez Bankası kurlarını yayımlayan Frankfurter hizmetinden (api.frankfurter.dev) herkese açık günlük kur tablosunu indirir. İstek seninle veya kayıtlarınla ilgili hiçbir bilgi içermez. Her internet isteğinde olduğu gibi sağlayıcı IP adresini görebilir. Bunu kapatmak için manuel kurlara geçebilirsin.", "3.1 sürümünden itibaren yatırımları kullanırsan Kumbi altın, gümüş, platin ve kripto fiyatlarını Gold-API (api.gold-api.com) ve Frankfurter hizmetlerinden indirir. Güncel fiyatlar, neye sahip olursan ol hep birlikte istenir. Fiyat grafiği veya “yatırsaydım ne olurdu?” hesabı için Frankfurter'a gönderilen istekte gösterilen varlık ya da seçtiğin gün ve ana para birimin bulunur. Tutarların ve varlıkların hiçbir zaman gönderilmez. Bu sağlayıcılar IP adresini görebilir; manuel kurlar bu istekleri de kapatır."] },
      { title: "5. Banka logoları (3.1 sürümünden itibaren)", paragraphs: ["Eklediğin bankanın logosunu göstermek için Kumbi, resmi Logo.dev hizmetinden (img.logo.dev) yükler. İstek, bankanın herkese açık web adresini içerir; örneğin “garantibbva.com.tr”. IBAN'ın, hesap bilgilerin, tutarlar ve yazdığın adlar asla gönderilmez. Logo.dev ayrıca IP adresini ve isteğin zamanını alır; yani bu IP adresinden o bankanın logosunun istendiğini görebilir.", "Kumbi, 3.2 sürümünden itibaren Netflix gibi bilinen aboneliklerin logolarını da aynı şekilde yükler. Yazdığın ad, cihazında uygulamanın içindeki bir listeyle karşılaştırılır; yalnızca servis listedeyse herkese açık web adresi gönderilir, örneğin “netflix.com”. Logo.dev böylece bu IP adresinden o servisin logosunun istendiğini görebilir. Aynı ayar iki tür logoyu da kapatır.", "Logo.dev, gizlilik politikasına göre istek kayıtlarını 120 gün içinde siler, güvenlik kayıtlarını 400 güne kadar saklar, bunları hizmetini çalıştırmak, korumak ve geliştirmek için kullanır, kişisel verileri satmaz ve verileri ABD'de işleyebilir: https://www.logo.dev/privacy. Logoları istediğin zaman Ayarlar › Görünüm › Banka logoları bölümünden kapatabilirsin; o zaman Kumbi baş harfleri gösterir ve bu istekleri göndermez."] },
      { title: "6. Kamera, Face ID ve bildirimler", paragraphs: ["Kamera yalnızca fiş taradığında kullanılır; görüntü cihazında işlenir, saklanmaz ve yüklenmez. Face ID iOS tarafından yönetilir — Kumbi yalnızca doğrulamanın başarılı olup olmadığını öğrenir. Hatırlatmalar cihazında planlanan yerel bildirimlerdir."] },
      { title: "7. Cihaz üzerinde zekâ", paragraphs: ["Fiş tanıma, asistan ve kategori önerileri Apple'ın cihaz üzerinde çalışan çerçevelerini kullanır. Verilerin bize veya üçüncü taraf yapay zekâ hizmetlerine gönderilmez.", "Yapıştırdığın, paylaştığın veya bir Kestirmeler otomasyonuyla ilettiğin banka mesajları ve içe aktardığın ekstreler (PDF, CSV, ekran görüntüsü) cihazında okunur. İçerikleri hiçbir zaman yüklenmez."] },
      { title: "8. Satın almalar", paragraphs: ["Abonelikler ve satın almalar Apple tarafından işlenir. Adını, ödeme bilgilerini veya Apple Hesabı bilgilerini almayız; yalnızca aşağıda yazılanları öğreniriz.", "Kumbi, Pro’yu açmak ve satın almaları geri yüklemek için RevenueCat kullanır. RevenueCat, Kumbi’deki satın alma geçmişini, rastgele bir kimliği ve IP adresinden çıkarılan ülkeyi alır; izin verilen durumlarda ayrıca kurulumun bir Apple Ads kampanyasından gelip gelmediğini gösteren bir Apple belirteci alır. Adın, ödeme bilgilerin veya kayıtların gönderilmez. Bunları abonelikleri yürütmek ve kaç tane satıldığını görmek için kullanırız."] },
      { title: "9. Yedekler ve dışa aktarma", paragraphs: ["Yedek ve dışa aktarma dosyaları cihazında oluşturulur ve yalnızca senin seçtiğin yere kaydedilir veya paylaşılır. Parola korumalı yedekler AES-256-GCM ile şifrelenir; unutulan bir parolayı kurtaramayız."] },
      { title: "10. Çocuklar", paragraphs: ["Kumbi 13 yaşından küçük çocuklara yönelik değildir ve onlardan — ya da başka herhangi birinden — bilerek veri toplamaz.", "3.2 sürümünden itibaren: Bir yasa gerektirdiğinde Kumbi, Apple’dan yaş grubunu ister (13 yaş altı, 13–15, 16–17 veya 18 ve üzeri); doğum tarihini asla istemez. Bu bilgi yalnızca cihazında saklanır, iCloud’a veya yedeklere girmez ve kimseyle paylaşılmaz. Yanıt gelene kadar kullanım istatistikleri ve satın almaların Apple Ads ile ilişkilendirilmesi kapalı kalır; 18 yaş altında hiç açılmaz, 13 yaş altında banka logoları da istenmez."] },
      { title: "11. Değişiklikler ve iletişim", paragraphs: ["Bu politika değişirse bu sayfayı ve yukarıdaki tarihi güncelleriz. Soruların için support@ardasnturk.com adresine yaz."] },
    ],
    termsTitle: "Kullanım Koşulları",
    termsIntro:
      "Kumbi, Apple'ın Standart Lisanslı Uygulama Son Kullanıcı Lisans Sözleşmesi (EULA) ve aşağıdaki koşullar kapsamında sana lisanslanır.",
    termsSections: [
      { title: "1. Lisans", paragraphs: ["Kumbi kullanımın Apple'ın Standart EULA'sına tabidir: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"] },
      { title: "2. Kumbi Pro abonelikleri", paragraphs: ["Kumbi Pro, otomatik yenilenen bir abonelik (aylık, 3 aylık veya yıllık) ya da tek seferlik ömür boyu satın alma olarak sunulur. Ödeme, satın almayı onayladığında veya ücretsiz deneme sona erdiğinde Apple Hesabından alınır.", "Abonelikler, mevcut dönemin bitiminden en az 24 saat önce iptal edilmezse otomatik olarak yenilenir. Aboneliklerini Apple Hesabı ayarlarından yönetebilir veya iptal edebilirsin. Abonelik satın aldığında ücretsiz denemenin kullanılmayan kısmı sona erer. İadeler Apple tarafından yürütülür."] },
      { title: "3. Finansal tavsiye değildir", paragraphs: ["Kumbi kendi harcamalarını kaydetmene ve anlamana yardımcı olur. Finansal, vergi veya yatırım tavsiyesi vermez. Döviz kurları bilgi amaçlıdır ve bankanın kullandığı kurlardan farklı olabilir."] },
      { title: "4. Verilerin", paragraphs: ["Verilerin sana aittir. Örneğin iCloud eşitleme veya dışa aktarma ve yedekleme özellikleriyle yedek almak senin sorumluluğundadır."] },
      { title: "5. İletişim", paragraphs: ["Bu koşullarla ilgili soruların için: support@ardasnturk.com."] },
    ],
  },
  support: {
    title: "Destek",
    intro: "Bir şey çalışmıyor mu, ya da Kumbi'yi daha iyi yapacak bir fikrin mi var? Seni dinlemek isteriz.",
    emailLabel: "Bize yaz",
    emailHint: "Bir sorun bildiriyorsan lütfen iPhone modelini ve iOS sürümünü ekle. Asla parola veya banka bilgisi gönderme.",
    topics: [
      { title: "Satın alımları geri yükle", text: "Uygulamada Ayarlar › Kumbi Pro'yu aç ve “Satın alımları geri yükle”ye dokun. Pro'yu satın aldığın Apple Hesabını kullan." },
      { title: "iCloud eşitleme", text: "Her cihazda iCloud'a giriş yaptığından emin ol. Her cihazda Kumbi › Ayarlar › iCloud Eşitleme'yi aç." },
      { title: "Apple Watch", text: "Kurulumdan sonra Kumbi'yi iPhone'unda bir kez aç; böylece saat para birimini ve kategorilerini alır." },
      { title: "Yeni iPhone'a geçiş", text: "iCloud eşitlemeyi kullan ya da Ayarlar › Yedekleme'den bir yedek oluşturup dosyayı yeni iPhone'unda aç." },
    ],
  },
};
