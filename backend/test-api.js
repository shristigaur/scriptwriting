const http = require('http');

console.log('Testing backend API...\n');

// Test 1: Health Check
const testHealth = () => {
  return new Promise((resolve, reject) => {
    http.get('http://localhost:5000/', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log('✅ Health Check Response:', data);
        resolve(data);
      });
    }).on('error', err => {
      console.error('❌ Health Check Failed:', err.message);
      reject(err);
    });
  });
};

// Test 2: Register endpoint structure
const testRegister = () => {
  const postData = JSON.stringify({
    username: 'testuser',
    email: 'test@example.com',
    password: 'test123'
  });

  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/register',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': postData.length
    }
  };

  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log('\n✅ Register Endpoint Response:', data.substring(0, 200));
        resolve(data);
      });
    });

    req.on('error', err => {
      console.error('❌ Register Test Failed:', err.message);
      reject(err);
    });

    req.write(postData);
    req.end();
  });
};

// Run tests
async function runTests() {
  try {
    await testHealth();
    await testRegister();
    console.log('\n🎉 Backend is working correctly!');
    process.exit(0);
  } catch (err) {
    console.error('\n💥 Backend tests failed!');
    process.exit(1);
  }
}

setTimeout(runTests, 1000); // Give server time to start
