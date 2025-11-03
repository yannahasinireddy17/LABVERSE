const { MongoClient } = require('mongodb');

async function approveAll() {
    try {
        const client = await MongoClient.connect('mongodb://localhost:27017');
        const db = client.db('labverse');
        const users = db.collection('users');

        // Show all users before update
        console.log('Before update:');
        const beforeUsers = await users.find({}).toArray();
        console.log(beforeUsers.map(u => ({
            userId: u.userId,
            role: u.role,
            approved: u.approved,
            name: u.name
        })));

        // Update all users to approved
        const result = await users.updateMany(
            {},  // match all documents
            { $set: { approved: true } }
        );

        // Show all users after update
        console.log('\nAfter update:');
        const afterUsers = await users.find({}).toArray();
        console.log(afterUsers.map(u => ({
            userId: u.userId,
            role: u.role,
            approved: u.approved,
            name: u.name
        })));

        console.log(`\nModified ${result.modifiedCount} users`);
        await client.close();
    } catch (err) {
        console.error('Error:', err);
    }
}

approveAll();