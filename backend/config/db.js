const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log('🔄 Connecting to MongoDB Atlas...');
    console.log('📍 URI:', process.env.MONGO_URI ? 'Set' : 'Not set');
    
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ MongoDB Connected Successfully');
    console.log(`📍 Host: ${conn.connection.host}`);
    console.log(`📍 Database: ${conn.connection.name}`);
    
  } catch (error) {
    console.error('❌ MongoDB Atlas connection failed:', error.message);
    console.error('📁 Full error:', error);
    
    if (error.message.includes('authentication failed')) {
      console.error('💡 MongoDB credentials invalid – check username/password');
    }
    if (error.message.includes('ENOTFOUND')) {
      console.error('💡 Network error – check internet connection');
    }
    if (error.message.includes('IP')) {
      console.error('💡 IP whitelist error – add your IP to MongoDB Atlas');
    }
    
    process.exit(1);
  }
};

module.exports = connectDB;