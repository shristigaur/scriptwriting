require('dotenv').config()
const mongoose = require('mongoose')

async function testConnection() {
  try {
    console.log('Testing MongoDB connection...')
    console.log('MongoDB URI:', process.env.MONGO_URI ? 'Found' : 'Not found')
    
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    
    console.log('✅ MongoDB connected successfully!')
    console.log('Database name:', mongoose.connection.name)
    console.log('Connection state:', mongoose.connection.readyState)
    
    // Test creating a simple document
    const TestSchema = new mongoose.Schema({ message: String, timestamp: Date })
    const Test = mongoose.model('Test', TestSchema)
    
    const doc = await Test.create({
      message: 'Database connection test successful!',
      timestamp: new Date()
    })
    
    console.log('✅ Test document created:', doc._id)
    
    // Clean up
    await Test.deleteOne({ _id: doc._id })
    console.log('✅ Test document deleted')
    
    await mongoose.connection.close()
    console.log('✅ Connection closed')
    console.log('\n🎉 Database is fully connected and working!')
    
  } catch (err) {
    console.error('❌ Error:', err.message)
    process.exit(1)
  }
}

testConnection()
