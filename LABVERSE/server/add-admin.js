const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

async function setupAdmin() {
    try {
        const client = await MongoClient.connect('mongodb://localhost:27017');
        const db = client.db('labverse');
        const users = db.collection('users');

        // Create admin if doesn't exist
        const adminExists = await users.findOne({ role: 'admin' });
        if (!adminExists) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);
            
            await users.insertOne({
                userId: 'admin',
                password: hashedPassword,
                name: 'System Admin',
                role: 'admin',
                approved: true
            });
            console.log('Created admin account (userId: admin, password: admin123)');
        }

        // Approve all pending users
        const result = await users.updateMany(
            { approved: false },
            { $set: { approved: true } }
        );
        console.log(`Approved ${result.modifiedCount} pending users`);

        await client.close();
        console.log('Done! All users have been approved.');
    } catch (err) {
        console.error('Error:', err);
    }
}

setupAdmin();