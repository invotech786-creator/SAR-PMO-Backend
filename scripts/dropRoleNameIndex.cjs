const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://localhost:27017/sar_pmo_portal'; // Update if needed

async function dropIndex() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  try {
    const result = await mongoose.connection.db.collection('roles').dropIndex('name_1');
    console.log('Index dropped:', result);
  } catch (err) {
    if (err.codeName === 'IndexNotFound') {
      console.log('Index not found, nothing to drop.');
    } else {
      console.error('Error dropping index:', err);
    }
  } finally {
    await mongoose.disconnect();
  }
}

dropIndex(); 