const dns = require('dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Hod = require('./models/Hod');
// Load environment variables
require('dotenv').config();

async function createUser() {
  // Use the requested credentials by default, while allowing command-line overrides.
  const email = (process.argv[2] || 'u.meena37723@gmail.com').trim().toLowerCase();
  const plainPassword = process.argv[3] || '12345';

  try {
    // 1. Connect to the database
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/AntiGravity');
    console.log('✅ Connected to the database.');

    // 2. Hash the password securely with bcrypt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(plainPassword, salt);

    // 3. Insert or update the user (include defaults compatible with shared `users` collection indexes)
    const result = await Hod.findOneAndUpdate(
      { email: email },
      {
        $set: { password: hashedPassword },
        $setOnInsert: {
          id: `HOD-${Date.now()}`,
          name: 'HOD User',
          staffId: `HOD-${Date.now()}`,
          department: 'Administration',
          role: 'HOD',
          status: 'Active',
          initials: 'HU',
          avatarBg: '#10B981',
        },
      },
      { new: true, upsert: true, runValidators: true, strict: false }
    );

    console.log(`\n🎉 Success! User has been inserted/updated.`);
    console.log(`📧 Email: ${result.email}`);
    console.log(`🔑 Password: ${plainPassword} (Secured as a hash in the Database)`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Database operation failed:', error);
    process.exit(1);
  }
}

createUser();
