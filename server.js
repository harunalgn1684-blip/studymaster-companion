const express = require('express');
const path = require('path');
const http = require('http');
const socketIo = require('socket.io');
const crypto = require('crypto');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*", // In production, specify your domain
    methods: ["GET", "POST"]
  }
});

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Store pairing codes and connections
const pairingCodes = new Map(); // code -> { deviceId, createdAt, expiresAt }
const deviceConnections = new Map(); // deviceId -> socketId
const webConnections = new Map(); // code -> socketId

// Middleware
app.use(express.json());

// Generate a unique 4-digit code
function generateUniqueCode() {
  let code;
  do {
    code = Math.floor(1000 + Math.random() * 9000).toString(); // 1000-9999
  } while (pairingCodes.has(code));
  return code;
}

// Clean up expired codes
function cleanupExpiredCodes() {
  const now = Date.now();
  for (const [code, data] of pairingCodes.entries()) {
    if (now > data.expiresAt) {
      pairingCodes.delete(code);
      if (webConnections.has(code)) {
        webConnections.delete(code);
      }
    }
  }
}

// Generate pairing code endpoint
app.post('/api/generate-code', (req, res) => {
  cleanupExpiredCodes();
  
  const code = generateUniqueCode();
  const deviceId = crypto.randomBytes(16).toString('hex');
  const createdAt = Date.now();
  const expiresAt = createdAt + 5 * 60 * 1000; // 5 minutes expiration
  
  pairingCodes.set(code, {
    deviceId,
    createdAt,
    expiresAt
  });
  
  console.log(`Eşleştirme kodu oluşturuldu: ${code} cihaz için: ${deviceId}`);
  
  res.json({
    success: true,
    code,
    deviceId,
    expiresAt
  });
});

// Validate pairing code endpoint
app.post('/api/validate-code', (req, res) => {
  const { code, deviceId } = req.body;
  
  if (!code || !deviceId) {
    return res.status(400).json({
      success: false,
      message: 'Kod ve cihaz ID gereklidir'
    });
  }
  
  cleanupExpiredCodes();
  
  const pairingData = pairingCodes.get(code);
  if (!pairingData) {
    return res.status(404).json({
      success: false,
      message: 'Geçersiz veya süresi dolmuş kod'
    });
  }
  
  if (pairingData.deviceId !== deviceId) {
    return res.status(403).json({
      success: false,
      message: 'Cihaz ID uyuşmuyor'
    });
  }
  
  // Code is valid, remove it as it's now used
  pairingCodes.delete(code);
  
  res.json({
    success: true,
    message: 'Eşleştirme başarılı'
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Serve the main page for all GET requests (for SPA)
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('Yeni istemci bağlandı:', socket.id);
  
  // Handle web client connection for pairing
  socket.on('web-pairing-connect', (data) => {
    const { code } = data;
    console.log(`Web istemcisi eşleştirme için bağlandı, kod: ${code}`);
    
    cleanupExpiredCodes();
    
    if (pairingCodes.has(code)) {
      webConnections.set(code, socket.id);
      socket.emit('pairing-status', { status: 'waiting', message: 'Cihazın bağlanması bekleniyor...' });
    } else {
      socket.emit('pairing-status', { status: 'error', message: 'Geçersiz veya süresi dolmuş kod' });
    }
  });
  
  // Handle device connection for pairing
  socket.on('device-pairing-connect', (data) => {
    const { code, deviceId } = data;
    console.log(`Cihaz eşleştirme için bağlandı, kod: ${code}`);
    
    cleanupExpiredCodes();
    
    const pairingData = pairingCodes.get(code);
    if (pairingData && pairingData.deviceId === deviceId) {
      // Valid pairing, establish connection
      deviceConnections.set(deviceId, socket.id);
      
      // Notify web client of successful pairing
      if (webConnections.has(code)) {
        const webSocketId = webConnections.get(code);
        io.to(webSocketId).emit('pairing-status', { 
          status: 'success', 
          message: 'Cihaz başarıyla eşleştirildi!',
          deviceId
        });
      }
      
      // Confirm pairing to device
      socket.emit('pairing-confirmed', { deviceId });
    } else {
      socket.emit('pairing-error', { message: 'Geçersiz eşleştirme kodu veya cihaz ID' });
    }
  });
  
  // Handle data synchronization
  socket.on('sync-data', (data) => {
    const { deviceId, type, payload } = data;
    console.log(`Cihazdan veri senkronizasyon isteği ${deviceId}:`, type);
    
    // Find the web connection for this device
    // In a real implementation, you would have a more robust mapping
    // For now, we'll broadcast to all web clients
    socket.broadcast.emit('data-update', { deviceId, type, payload });
  });
  
  // Handle web requests for data
  socket.on('request-data', (data) => {
    const { deviceId, type } = data;
    console.log(`Webden cihaz verisi isteği ${deviceId}:`, type);
    
    // Forward request to device
    const deviceSocketId = deviceConnections.get(deviceId);
    if (deviceSocketId) {
      io.to(deviceSocketId).emit('data-request', { type });
    }
  });
  
  socket.on('disconnect', () => {
    console.log('İstemci bağlantısı kesildi:', socket.id);
    
    // Clean up connections
    for (const [code, socketId] of webConnections.entries()) {
      if (socketId === socket.id) {
        webConnections.delete(code);
        break;
      }
    }
    
    for (const [deviceId, socketId] of deviceConnections.entries()) {
      if (socketId === socket.id) {
        deviceConnections.delete(deviceId);
        break;
      }
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`StudyMaster Arkadaş Sunucusu ${PORT} portunda çalışıyor`);
});