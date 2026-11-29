const dns = require('dns');
const mongoose = require('mongoose');

// Configure public DNS servers to resolve MongoDB SRV records reliably on Windows
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (dnsErr) {
  console.warn('DNS server configuration warning:', dnsErr.message);
}

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!mongoUri) {
    console.warn('⚠️ MONGO_URI not set — running in in-memory/stateless demo mode');
    return;
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000 // 5s timeout to prevent hanging
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Warning: ${error.message}`);
    console.warn(`⚠️ MONGO_URI unreachable — running in in-memory/stateless demo mode on port ${process.env.PORT || 5001}.`);
  }
};

module.exports = connectDB;
