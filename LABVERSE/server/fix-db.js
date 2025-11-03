const { MongoClient } = require('mongodb');

async function fixDb() {
  try {
    const client = await MongoClient.connect('mongodb://localhost:27017');
    const db = client.db('labverse');
    
    // Drop all indexes except _id
    const collection = db.collection('users');
    const indexes = await collection.indexes();
    for (const index of indexes) {
      if (index.name !== '_id_') {
        await collection.dropIndex(index.name);
        console.log('Dropped index:', index.name);
      }
    }
    
    // Create only the indexes we need
    await collection.createIndex({ userId: 1 }, { unique: true });
    console.log('Created userId unique index');
    
    // Clear any corrupted data (optional - uncomment if needed)
    await collection.deleteMany({});
    console.log('Cleared users collection');
    
    await client.close();
    console.log('Database fix completed successfully');
  } catch (err) {
    console.error('Error fixing database:', err);
  }
}

fixDb();