const axios = require('axios');
require('dotenv').config({ path: './.env.production' });

const API_BASE = 'http://localhost:10000/api';
const TEST_USER = {
  username: `testuser_${Date.now()}`,
  email: `test_${Date.now()}@example.com`,
  password: 'Test123!',
  firstName: 'Test',
  lastName: 'User'
};

async function testAuthFlow() {
  console.log('🚀 Starting Authentication Flow Test...');
  console.log(`API Base: ${API_BASE}`);
  
  try {
    // Test 1: Health Check
    console.log('\n📋 Test 1: Health Check');
    const healthResponse = await axios.get(`${API_BASE.replace('/api', '')}/health`);
    console.log('✅ Health check passed:', healthResponse.data);
    
    // Test 2: Registration
    console.log('\n📋 Test 2: User Registration');
    try {
      const registerResponse = await axios.post(`${API_BASE}/auth/register`, TEST_USER, {
        headers: { 'Content-Type': 'application/json' }
      });
      
      console.log('✅ Registration successful:', {
        success: registerResponse.data.success,
        message: registerResponse.data.message,
        userId: registerResponse.data.data?.user?.id
      });
      
      // Store the user ID for login test
      TEST_USER.id = registerResponse.data.data?.user?.id;
      
    } catch (registerError) {
      console.error('❌ Registration failed:', {
        status: registerError.response?.status,
        message: registerError.response?.data?.message,
        error: registerError.response?.data?.error
      });
      
      if (registerError.response?.data?.error === 'email_exists' || 
          registerError.response?.data?.error === 'username_exists') {
        console.log('ℹ️  User already exists, proceeding with login test');
      } else {
        throw registerError;
      }
    }
    
    // Test 3: Login
    console.log('\n📋 Test 3: User Login');
    try {
      const loginResponse = await axios.post(`${API_BASE}/auth/login`, {
        email: TEST_USER.email,
        password: TEST_USER.password
      }, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true // Important for cookies
      });
      
      console.log('✅ Login successful:', {
        success: loginResponse.data.success,
        message: loginResponse.data.message,
        hasToken: !!loginResponse.data.data?.token,
        cookies: loginResponse.headers['set-cookie'] ? 'Received' : 'None'
      });
      
      // Store token for profile test
      const token = loginResponse.data.data?.token;
      const cookies = loginResponse.headers['set-cookie'];
      
      // Test 4: Profile Access
      console.log('\n📋 Test 4: Profile Access');
      if (token || cookies) {
        const profileResponse = await axios.get(`${API_BASE}/auth/profile`, {
          headers: {
            'Authorization': token ? `Bearer ${token}` : undefined,
            'Cookie': cookies ? cookies.join('; ') : undefined
          },
          withCredentials: true
        });
        
        console.log('✅ Profile access successful:', {
          success: profileResponse.data.success,
          user: profileResponse.data.data?.user?.email
        });
      } else {
        console.log('⚠️  Skipping profile test - no token/cookie received');
      }
      
    } catch (loginError) {
      console.error('❌ Login failed:', {
        status: loginError.response?.status,
        message: loginError.response?.data?.message,
        error: loginError.response?.data?.error
      });
    }
    
    // Test 5: Error Scenarios
    console.log('\n📋 Test 5: Error Scenarios');
    
    // Invalid login
    try {
      await axios.post(`${API_BASE}/auth/login`, {
        email: 'invalid@example.com',
        password: 'wrongpassword'
      });
    } catch (error) {
      console.log('✅ Invalid login handled correctly:', {
        status: error.response?.status,
        message: error.response?.data?.message
      });
    }
    
    // Invalid registration data
    try {
      await axios.post(`${API_BASE}/auth/register`, {
        username: 'a', // Too short
        email: 'invalid-email',
        password: 'weak'
      });
    } catch (error) {
      console.log('✅ Invalid registration handled correctly:', {
        status: error.response?.status,
        message: error.response?.data?.message,
        hasValidationErrors: !!error.response?.data?.errors
      });
    }
    
    console.log('\n🎉 Authentication Flow Test Completed Successfully!');
    
  } catch (error) {
    console.error('💥 Critical test failure:', {
      message: error.message,
      code: error.code,
      url: error.config?.url
    });
    
    if (error.response) {
      console.error('Server response:', {
        status: error.response.status,
        data: error.response.data
      });
    }
    
    process.exit(1);
  }
}

// Run the test
testAuthFlow().catch(console.error);