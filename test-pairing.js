// Test script for device pairing functionality
const http = require('http');

// Test generating a pairing code
console.log('Testing pairing code generation...');

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/generate-code',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  }
};

const req = http.request(options, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      console.log('Response:', response);
      
      if (response.success) {
        console.log(`✓ Successfully generated code: ${response.code}`);
        console.log(`✓ Device ID: ${response.deviceId}`);
        console.log(`✓ Expires at: ${new Date(response.expiresAt)}`);
      } else {
        console.log('✗ Failed to generate code');
      }
    } catch (error) {
      console.error('Error parsing response:', error);
    }
  });
});

req.on('error', (error) => {
  console.error('Error:', error);
});

req.end();

console.log('Test request sent. Check server logs for results.');