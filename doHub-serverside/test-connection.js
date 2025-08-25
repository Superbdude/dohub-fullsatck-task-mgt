const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb+srv://oguntaderasaq30:Oguntade98@cluster0.c1ecc4o.mongodb.net/dohub?retryWrites=true&w=majority&appName=Cluster0';

async function testConnection() {
  try {
    console.log('🔗 Testing MongoDB Atlas connection...');
    
    const conn = await mongoose.connect(MONGODB_URI);

    console.log('✅ MongoDB Connected successfully!');
    console.log(`📊 Database: ${conn.connection.db.databaseName}`);
    console.log(`🏠 Host: ${conn.connection.host}`);
    
    // Test a simple query
    const collections = await conn.connection.db.listCollections().toArray();
    console.log('📋 Collections:', collections.map(c => c.name));
    
    await mongoose.disconnect();
    console.log('👋 Connection closed');
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    
    if (error.name === 'MongooseServerSelectionError') {
      console.log('💡 Tips:');
      console.log('1. Check your internet connection');
      console.log('2. Verify MongoDB Atlas cluster is running');
      console.log('3. Check if IP is whitelisted in Atlas dashboard');
      console.log('4. Verify username/password in connection string');
    }
  }
}

testConnection();