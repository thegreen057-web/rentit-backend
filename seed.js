// Quick script to add sample properties to your database
// Run this once: node seed.js

const mongoose = require('mongoose');
const Property = require('./models/Property');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/rentit-db', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB');
  seedProperties();
}).catch(err => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

async function seedProperties() {
  try {
  
    // Clear existing properties (optional)
    await Property.deleteMany({});

    // Insert sample properties
    const inserted = await Property.insertMany(sampleProperties);
    console.log(`✅ Added ${inserted.length} sample properties!`);
    console.log('Properties:', inserted);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding properties:', error);
    process.exit(1);
  }
}
