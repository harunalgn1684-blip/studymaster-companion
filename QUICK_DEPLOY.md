# Hızlı Dağıtım Kılavuzu - StudyMaster Arkadaş Web Sitesi

Bu kılavuz, StudyMaster Arkadaş Web Sitesini birkaç dakika içinde dağıtmayı açıklar.

## 1. Hazırlık

1. Bu dizindeki tüm dosyaların bir kopyasını alın:
   ```
   c:\Projects\studymaster-final\web\
   ```

2. Kopyaladığınız dizine gidin

## 2. Bağımlılıkları Kurun

Terminalde şu komutu çalıştırın:
```bash
npm install --production
```

## 3. Sunucuyu Başlatın

```bash
node server.js
```

Sunucu 3000 portunda çalışmaya başlayacaktır.

## 4. Web Sitesine Erişin

Tarayıcınızda şu adresi açın:
```
http://localhost:3000
```

## 5. Sağlık Kontrolü

Sunucunun düzgün çalıştığını doğrulamak için:
```
http://localhost:3000/health
```

## 6. Üretim Ortamı için Yapılandırma

### Ortam Değişkenleri
```bash
PORT=80 NODE_ENV=production node server.js
```

### CORS Yapılandırması
`server.js` dosyasında şu bölümü güncelleyin:
```javascript
const io = socketIo(server, {
  cors: {
    origin: "https://yourdomain.com", // Gerçek alan adınız
    methods: ["GET", "POST"]
  }
});
```

## 7. Arka Plan Hizmeti Olarak Çalıştırma (Linux)

1. `studymaster-companion.service` dosyasını `/etc/systemd/system/` dizinine kopyalayın
2. Servisi etkinleştirin:
   ```bash
   sudo systemctl enable studymaster-companion
   ```
3. Servisi başlatın:
   ```bash
   sudo systemctl start studymaster-companion
   ```

## 8. Ters Proxy Yapılandırması (Nginx)

1. `nginx.conf` dosyasını `/etc/nginx/sites-available/` dizinine kopyalayın
2. Sembolik bağlantı oluşturun:
   ```bash
   sudo ln -s /etc/nginx/sites-available/studymaster-companion /etc/nginx/sites-enabled/
   ```
3. Nginx'i yeniden başlatın:
   ```bash
   sudo systemctl reload nginx
   ```

## 9. Mobil Uygulama Yapılandırması

Web sitesini dağıttıktan sonra, mobil uygulamadaki sunucu URL'sini güncellemeniz gerekir:

1. `app/(drawer)/device-pairing.tsx` dosyasını açın
2. `COMPANION_SERVER_URL` sabitini güncelleyin:
   ```javascript
   const COMPANION_SERVER_URL = 'https://your-deployed-url.com';
   ```
3. Mobil uygulamayı yeniden oluşturun ve dağıtın

## 10. Popüler Barındırma Platformları

### Heroku
```bash
heroku create your-app-name
git push heroku main
heroku open
```

### Vercel
```bash
npm install -g vercel
vercel --prod
```

### DigitalOcean App Platform
1. Yeni bir uygulama oluşturun
2. GitHub deponuzu bağlayın
3. Derleme komutunu ayarlayın: `npm install`
4. Çalıştırma komutunu ayarlayın: `node server.js`
5. Portu ayarlayın: `3000`

## Sorun Giderme

### Yaygın Sorunlar

1. **Port zaten kullanımda**
   - Farklı bir port kullanın: `PORT=3001 node server.js`

2. **Bağlantı reddedildi**
   - Sunucunun çalıştığını doğrulayın
   - Güvenlik duvarı ayarlarını kontrol edin

3. **WebSocket bağlantı hatası**
   - CORS yapılandırmasını kontrol edin
   - Ters proxy ayarlarını doğrulayın

### Günlükleri Kontrol Etme
```bash
# Linux sistem günlükleri
journalctl -u studymaster-companion -f

# Uygulama günlükleri
tail -f /var/log/studymaster-companion.log
```