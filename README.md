# Kaos Gecesi 2027
2–6 oyuncu ve isteğe bağlı ortak ekran. Oda oluşturup davet bağlantısını paylaşın. Ortak ekran kullanıyorsanız o ekranda karakter seçmeyin. Ses tek cihazda açılabilir. Oda 24 saat sonra silinir.

## Cloudflare Workers
GitHub deposunu Workers Builds üzerinden bağlayın. Proje adı kaos-gecesi, kök dizin depo kökü, dağıtım komutu npm run deploy. Node.js 22 veya 24 kullanın. wrangler.jsonc oda bazlı Durable Object ve statik dosyaları tanımlar. Yalnızca public dizinini yayınlamak çok oyunculu oyunu çalıştırmaz.

Yerel geliştirme için npm ci ve npm run dev kullanın.
