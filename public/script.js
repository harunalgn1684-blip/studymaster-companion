// DOM Elements
const generateCodeBtn = document.getElementById('generate-code-btn');
const codeDisplay = document.getElementById('code-display');
const codeValue = document.getElementById('code-value');
const countdownElement = document.getElementById('countdown');
const pairingStatus = document.getElementById('pairing-status');
const pairingSection = document.getElementById('pairing-section');
const dashboardSection = document.getElementById('dashboard-section');

// Socket.IO connection
const socket = io();

let currentCode = null;
let countdownInterval = null;
let expiresAt = null;

// Generate pairing code
generateCodeBtn.addEventListener('click', async () => {
    try {
        generateCodeBtn.disabled = true;
        generateCodeBtn.textContent = 'Oluşturuluyor...';
        
        const response = await fetch('/api/generate-code', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        const data = await response.json();
        
        if (data.success) {
            currentCode = data.code;
            expiresAt = new Date(data.expiresAt);
            
            // Display the code
            codeValue.textContent = currentCode;
            codeDisplay.classList.remove('hidden');
            
            // Start countdown
            startCountdown();
            
            // Connect to socket for pairing status updates
            socket.emit('web-pairing-connect', { code: currentCode });
            
            // Listen for pairing status updates
            socket.on('pairing-status', (data) => {
                updatePairingStatus(data);
            });
        } else {
            showError('Eşleştirme kodu oluşturulamadı');
        }
    } catch (error) {
        console.error('Kod oluşturulurken hata oluştu:', error);
        showError('Eşleştirme kodu oluşturulamadı');
    } finally {
        generateCodeBtn.disabled = false;
        generateCodeBtn.textContent = 'Eşleştirme Kodu Oluştur';
    }
});

// Start countdown timer
function startCountdown() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
    }
    
    updateCountdown();
    
    countdownInterval = setInterval(() => {
        updateCountdown();
    }, 1000);
}

// Update countdown display
function updateCountdown() {
    if (!expiresAt) return;
    
    const now = new Date();
    const diff = expiresAt - now;
    
    if (diff <= 0) {
        // Code expired
        clearInterval(countdownInterval);
        countdownElement.textContent = '0:00';
        showError('Eşleştirme kodunun süresi doldu');
        return;
    }
    
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    
    countdownElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Update pairing status display
function updatePairingStatus(data) {
    pairingStatus.classList.remove('hidden', 'success', 'error', 'waiting');
    
    if (data.status === 'success') {
        pairingStatus.classList.add('success');
        pairingStatus.innerHTML = `
            <h3>Cihaz Başarıyla Eşleştirildi!</h3>
            <p>${data.message}</p>
            <button id="dashboard-btn" class="btn primary">Kontrol Paneline Git</button>
        `;
        
        // Add event listener to dashboard button
        document.getElementById('dashboard-btn').addEventListener('click', () => {
            pairingSection.classList.add('hidden');
            dashboardSection.classList.remove('hidden');
            loadDashboardData();
        });
        
        // Clear countdown
        if (countdownInterval) {
            clearInterval(countdownInterval);
        }
    } else if (data.status === 'error') {
        pairingStatus.classList.add('error');
        pairingStatus.innerHTML = `<p>${data.message}</p>`;
    } else if (data.status === 'waiting') {
        pairingStatus.classList.add('waiting');
        pairingStatus.innerHTML = `<p>${data.message}</p>`;
    }
}

// Show error message
function showError(message) {
    pairingStatus.classList.remove('hidden', 'success', 'waiting');
    pairingStatus.classList.add('error');
    pairingStatus.innerHTML = `<p>${message}</p>`;
}

// Load dashboard data
function loadDashboardData() {
    // In a real implementation, this would fetch data from the paired device
    document.getElementById('today-tasks').textContent = '5';
    document.getElementById('upcoming-reviews').textContent = '3';
    document.getElementById('study-time').textContent = '2s 30d';
    document.getElementById('completed-tasks').textContent = '75%';
    
    document.getElementById('recent-activity').innerHTML = `
        <div class="activity-item">
            <p>Matematik tekrarı tamamlandı - 10 dakika önce</p>
        </div>
        <div class="activity-item">
            <p>Yeni Fizik görevi eklendi - 1 saat önce</p>
        </div>
        <div class="activity-item">
            <p>Kimya çalışma oturumu tamamlandı - 2 saat önce</p>
        </div>
    `;
}

// Handle page visibility changes to detect when tab is active
document.addEventListener('visibilitychange', () => {
    if (!document.hidden && currentCode) {
        // Reconnect to socket when tab becomes visible
        socket.emit('web-pairing-connect', { code: currentCode });
    }
});