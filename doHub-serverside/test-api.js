const axios = require('axios');

const API_BASE = 'http://localhost:5001/api/tasks';

async function testAPI() {
  try {
    console.log('🧪 Testing API endpoints...');
    
    // Test GET /tasks
    console.log('\n📋 Testing GET /tasks...');
    const response = await axios.get(API_BASE);
    console.log('✅ GET /tasks successful');
    console.log(`📊 Found ${response.data.data.length} tasks`);
    
    // Test POST /tasks
    console.log('\n➕ Testing POST /tasks...');
    const newTask = {
      title: 'Test Task from API',
      text: 'This is a test task created via API',
      description: 'Additional description for the test task',
      category: 'work',
      priority: 'medium',
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['test', 'api'],
      estimatedTime: 60
    };
    
    const postResponse = await axios.post(API_BASE, newTask);
    console.log('✅ POST /tasks successful');
    console.log(`🆕 Created task: ${postResponse.data.data.title}`);
    
    const taskId = postResponse.data.data.id;
    
    // Test GET /tasks/:id
    console.log('\n🔍 Testing GET /tasks/:id...');
    const getSingleResponse = await axios.get(`${API_BASE}/${taskId}`);
    console.log('✅ GET /tasks/:id successful');
    console.log(`📋 Task details: ${getSingleResponse.data.data.title}`);
    
    // Test PUT /tasks/:id
    console.log('\n✏️ Testing PUT /tasks/:id...');
    const updateData = { title: 'Updated Test Task' };
    const putResponse = await axios.put(`${API_BASE}/${taskId}`, updateData);
    console.log('✅ PUT /tasks/:id successful');
    console.log(`📝 Updated task: ${putResponse.data.data.title}`);
    
    // Test DELETE /tasks/:id
    console.log('\n🗑️ Testing DELETE /tasks/:id...');
    const deleteResponse = await axios.delete(`${API_BASE}/${taskId}`);
    console.log('✅ DELETE /tasks/:id successful');
    console.log(`❌ Deleted task: Task deleted successfully`);
    
    console.log('\n🎉 All API tests completed successfully!');
    
  } catch (error) {
    if (error.response) {
      console.error('❌ API Error:', error.response.status, error.response.data);
    } else if (error.request) {
      console.error('❌ Network Error:', error.message);
      console.log('💡 Make sure the server is running on port 5000');
    } else {
      console.error('❌ Error:', error.message);
    }
  }
}

testAPI();