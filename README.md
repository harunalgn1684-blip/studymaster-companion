# StudyMaster Arkadaş Web Sitesi

Bu, StudyMaster mobil uygulaması için kullanıcıların mobil cihazlarını web arayüzüyle eşleştirmesine 
ve veri senkronizasyonu ile uzaktan kontrol yapmasına olanak tanıyan bir arkadaş web sitesidir.

## Özellikler

- Benzersiz 4 haneli kodlarla cihaz eşleştirme
- Mobil ve web arasında gerçek zamanlı veri senkronizasyonu
- Çalışma istatistiklerinin gösterildiği kontrol paneli
- Güvenli ve geçici eşleştirme kodları

## Kurulum

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

2. Sunucuyu başlatın:
   ```bash
   npm start
   ```

3. Geliştirme için otomatik yeniden başlatma:
   ```bash
   npm run dev
   ```

## Dağıtım (Deployment)

Uygulamayı dağıtmak için ayrıntılı talimatlara [DEPLOYMENT.md](DEPLOYMENT.md) dosyasından ulaşabilirsiniz.

### Hızlı Başlangıç (Heroku için)
```bash
# Heroku CLI'yi kurun ve giriş yapın
heroku login

# Yeni bir uygulama oluşturun
heroku create studymaster-companion

# Uygulamayı dağıtın
git push heroku main

# Uygulamayı açın
heroku open
```

## Nasıl Çalışır

1. Kullanıcı arkadaş web sitesini ziyaret eder ve "Eşleştirme Kodu Oluştur"a tıklar
2. Benzersiz 4 haneli bir kod oluşturulur ve gösterilir (5 dakika geçerlidir)
3. Kullanıcı StudyMaster mobil uygulamasını açar ve "Cihaz Eşleştirme" bölümüne gider
4. Kullanıcı 4 haneli kodu mobil uygulamaya girer
5. Mobil uygulama kodu kullanarak web sitesi arka ucuna bağlanır
6. Cihazlar eşleştirilir ve artık veri senkronize edilebilir

## API Uç Noktaları

### POST /api/generate-code
Benzersiz 4 haneli eşleştirme kodu oluşturur.

Yanıt:
```json
{
  "success": true,
  "code": "1234",
  "deviceId": "mobil-abc123",
  "expiresAt": "zaman damgası"
}
```

### POST /api/validate-code
Eşleştirme kodunu doğrular (dahili kullanım).

### GET /health
Uygulamanın sağlık durumunu kontrol eder.

Yanıt:
```json
{
  "status": "OK",
  "timestamp": "2023-01-01T00:00:00.000Z",
  "uptime": 123.456
}
```

## WebSocket Olayları

### Web İstemcisi Olayları
- `web-pairing-connect`: Eşleştirme için web istemcisini bağlar
- `request-data`: Eşleştirilmiş cihazdan veri ister

### Mobil Cihaz Olayları
- `device-pairing-connect`: Eşleştirme için mobil cihazı bağlar
- `sync-data`: Web istemcisine veri gönderir

### Sunucu Olayları
- `pairing-status`: Eşleştirme durumu hakkında web istemcisini günceller
- `data-update`: Web istemcisine veri güncellemelerini gönderir
- `data-request`: Mobil cihazdan veri ister

## Güvenlik

- Her eşleştirme kodu benzersiz ve geçicidir (5 dakikalık son kullanma süresi)
- Kodlar tek kullanımlıktır ve başarılı eşleştirmeden sonra silinir
- Cihaz ID'leri, yalnızca doğru cihazın kodla eşleşmesini sağlar
- Tüm bağlantılar sunucu tarafında doğrulanır

## Mimari

```
┌─────────────────┐        ┌──────────────────┐        ┌──────────────────┐
│   Mobil Uygulama│◄──────►│   Arkadaş Sitesi │◄──────►│  Web Tarayıcısı  │
└─────────────────┘ Socket └──────────────────┘ Socket └──────────────────┘
                              │
                              ▼
                        ┌─────────────┐
                        │   Sunucu    │
                        └─────────────┘
```