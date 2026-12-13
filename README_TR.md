# Spor Dünyası — yayınlama paketi

Bu klasör, Spor Dünyası'nın Cloudflare Pages için hazırlanmış ilk çalışan proje paketidir.

## Neler var?
- Mobil uyumlu siyah-kırmızı spor portalı.
- Google News RSS üzerinden branş bazlı haber başlıkları ve kaynak bağlantıları (`/api/news`).
- API-Football üzerinden canlı futbol skorları (`/api/scores`).
- Haber ve skor istekleri tarayıcıya API anahtarı koymadan sunucu tarafında çalışır.
- Haber akışı 10 dakikada, skor akışı 1 dakikada yenilenir.

## Önemli notlar
- RSS haberleri başlık, kısa tanıtım ve orijinal kaynak bağlantısı olarak listelenir. Kaynak makalelerin tamamını kopyalamayın; lisans ve yayın şartlarına uyun.
- API-Football ücretsiz planı sınırlıdır. Ücretsiz kotayı aşmamak için cache kullanılır.
- Bu proje ilk sürümdür. Basketbol/tenis/Formula 1 canlı skorları, haber editör paneli, kullanıcı hesapları, bülten aboneliği, analitik ve reklam kodları ayrıca entegre edilmelidir.
- Reklam başvurusu için özgün haber/yorum üretimi, iletişim ve gizlilik sayfaları, çerez bildirimi ve politika uyumu tamamlanmalıdır.

## Cloudflare Pages'e yayınlama
1. Cloudflare hesabı açın ve Workers & Pages bölümüne girin.
2. Bu proje klasörünü GitHub'a yükleyin.
3. Cloudflare Pages > Create application > Connect to Git ile depoyu bağlayın.
4. Framework preset: None. Build command boş veya `exit 0`; output directory: `.`.
5. Deploy edin. `index.html` ana dizinde olduğu için ana sayfa açılır.
6. Pages projesinde Settings > Variables and Secrets > Add > Secret bölümünden `API_FOOTBALL_KEY` adında secret ekleyin.
7. API-Football hesabınızdan aldığınız API anahtarını bu secret değerine yapıştırın ve yeniden deploy edin.
8. `https://PROJE_ADI.pages.dev/api/news` ve `/api/scores` adreslerini test edin.

Cloudflare Pages Functions için `functions/` klasörü proje kökünde kalmalıdır. Functions destekli yayın için Git entegrasyonu veya Wrangler kullanın; yalnızca tek HTML dosyası yüklemek API fonksiyonlarını yayınlamaz.

## API anahtarı
API-Football hesabı: https://www.api-football.com/
Anahtarı HTML/JavaScript içine yazmayın. Sadece Cloudflare Secret olarak saklayın.

## Alan adı
Önce ücretsiz `*.pages.dev` adresiyle yayınlayabiliriz. Daha sonra bir alan adı satın alıp Cloudflare Pages > Custom domains bölümünden bağlayabilirsiniz.
