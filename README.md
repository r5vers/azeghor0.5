# Azeghor — Landing Page

Yapay zekâ tabanlı borsa analiz botu **Azeghor** için modern, koyu temalı tanıtım (landing) sayfası.

## Özellikler
- Tam ekran **hero** + animasyonlu parçacık küresi (canvas)
- Glassmorphism özellik kartları, fiyatlandırma katmanları, SSS
- Nokta-grid + parlama arka plan efektleri
- Scroll reveal animasyonları, cursor glow, responsive tasarım
- Bağımlılık yok — saf HTML / CSS / JS

## Çalıştırma
Statik bir sitedir, derleme gerektirmez:

```bash
# basit bir sunucu ile
python3 -m http.server 8000
# sonra tarayıcıda: http://localhost:8000
```

Ya da `index.html` dosyasını doğrudan tarayıcıda açabilirsin.

## Yapı
```
index.html        # sayfa içeriği
css/styles.css    # tema, düzen, animasyonlar
js/script.js      # orb animasyonu, nav, form, reveal
```

## Notlar
- Erken erişim formları şu an yalnızca ön yüzde çalışır (`js/script.js` içindeki `TODO`).
  Backend bağlandığında ilgili noktada API'ye `POST` atılmalıdır.
- İçerik bilgilendirme amaçlıdır, yatırım tavsiyesi değildir.
