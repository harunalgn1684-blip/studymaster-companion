// Simple test script to verify the server is working properly
const http = require('http');

console.log('Testing StudyMaster Companion Website...');

// Test health endpoint
const healthOptions = {
  hostname: 'localhost',
  port: 3000,
  path: '/health',
  method: 'GET'
};

const healthReq = http.request(healthOptions, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      console.log('Health check response:', response);
      
      if (response.status === 'OK') {
        console.log('✓ Health check passed');
      } else {
        console.log('✗ Health check failed');
      }
    } catch (error) {
      console.error('Error parsing health response:', error);
    }
  });
});

healthReq.on('error', (error) => {
  console.error('Health check error:', error.message);
});

healthReq.end();

// Test API endpoint
const apiOptions = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/generate-code',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  }
};

const apiReq = http.request(apiOptions, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      console.log('API response:', response);
      
      if (response.success) {
        console.log('✓ API test passed');
        console.log(`✓ Generated code: ${response.code}`);
      } else {
        console.log('✗ API test failed');
      }
    } catch (error) {
      console.error('Error parsing API response:', error);
    }
  });
});

apiReq.on('error', (error) => {
  console.error('API test error:', error.message);
});

apiReq.end();

console.log('Test requests sent. Check results above.');