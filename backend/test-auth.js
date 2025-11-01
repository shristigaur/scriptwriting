const http = require('http');

// Test Registration
const testRegister = () => {
  const postData = JSON.stringify({
    username: 'testuser123',
    email: 'testuser123@example.com',
    password: 'test12345'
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
        console.log('\n📝 Registration Test:');
        console.log('Status:', res.statusCode);
        console.log('Response:', data);
        try {
          const parsed = JSON.parse(data);
          if (parsed.token && parsed.user) {
            console.log('✅ Registration successful!');
            console.log('User:', parsed.user);
            resolve(parsed);
          } else if (parsed.error) {
            console.log('❌ Error:', parsed.error);
            resolve(parsed);
          }
        } catch (e) {
          console.log('⚠️  Could not parse response');
        }
      });
    });

    req.on('error', err => {
      console.error('❌ Connection failed:', err.message);
      reject(err);
    });

    req.write(postData);
    req.end();
  });
};

// Test Login
const testLogin = () => {
  const postData = JSON.stringify({
    email: 'testuser123@example.com',
    password: 'test12345'
  });

  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/login',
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
        console.log('\n🔐 Login Test:');
        console.log('Status:', res.statusCode);
        console.log('Response:', data);
        try {
          const parsed = JSON.parse(data);
          if (parsed.token && parsed.user) {
            console.log('✅ Login successful!');
            console.log('User:', parsed.user);
            resolve(parsed);
          } else if (parsed.error) {
            console.log('❌ Error:', parsed.error);
            resolve(parsed);
          }
        } catch (e) {
          console.log('⚠️  Could not parse response');
        }
      });
    });

    req.on('error', err => {
      console.error('❌ Connection failed:', err.message);
      reject(err);
    });

    req.write(postData);
    req.end();
  });
};

async function runTests() {
  console.log('🧪 Testing Authentication Endpoints...\n');
  
  try {
    await testRegister();
    await new Promise(resolve => setTimeout(resolve, 500));
    await testLogin();
    console.log('\n✅ All tests completed!');
  } catch (err) {
    console.error('\n❌ Tests failed:', err.message);
  }
}

setTimeout(runTests, 1000);
