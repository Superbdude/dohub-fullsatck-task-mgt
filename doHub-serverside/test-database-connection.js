const mongoose = require('mongoose');
require('dotenv').config({ path: './.env.production' });

// Test MongoDB connection for production
async function testProductionDatabase() {
  console.log('🔍 Testing Production Database Connection...');
  
  const dbUri = process.env.MONGODB_URI;
  
  if (!dbUri) {
    console.error('❌ MONGODB_URI not found in production environment');
    process.exit(1);
  }
  
  console.log(`Database URI: ${dbUri.replace(/:[^:]*@/, ':****@')}`);
  
  try {
    const conn = await mongoose.connect(dbUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });
    
    console.log('✅ SUCCESS: Production database connected successfully!');
    console.log(`   Host: ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.db.databaseName}`);
    console.log(`   Collections: ${Object.keys(conn.connection.collections).join(', ')}`);
    
    // Check if users collection exists
    const collections = await conn.connection.db.listCollections().toArray();
    const usersCollection = collections.find(coll => coll.name === 'users');
    
    if (usersCollection) {
      console.log('✅ Users collection exists');
      const userCount = await conn.connection.db.collection('users').countDocuments();
      console.log(`   Total users: ${userCount}`);
    } else {
      console.log('⚠️  Users collection not found (will be created on first registration)');
    }
    
    await mongoose.disconnect();
    console.log('🔄 Database connection closed');
    
  } catch (error) {
    console.error('❌ FAILED to connect to production database:');
    console.error('   Error:', error.message);
    
    if (error.name === 'MongoServerSelectionError') {
      console.error('   Issue: Cannot connect to MongoDB server');
      console.error('   Check if:');
      console.error('     - MongoDB Atlas cluster is running');
      console.error('     - IP is whitelisted in Atlas');
      console.error('     - Database credentials are correct');
      console.error('     - Network connectivity exists');
    } else if (error.name === 'MongooseServerSelectionError') {
      console.error('   Issue: MongoDB server selection failed');
    } else if (error.name === 'MongoNetworkError') {
      console.error('   Issue: Network connectivity problem');
    }
    
    process.exit(1);
  }
}

// Run the test
testProductionDatabase().catch(console.error);