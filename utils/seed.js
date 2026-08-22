/**
 * One-time bootstrap script: creates the first admin user so you can log in
 * and use the /api/auth/register endpoint (which requires admin auth) for
 * everyone else. Run with: npm run seed
 *
 * Reads ADMIN_NAME / ADMIN_EMAIL / ADMIN_PASSWORD from env, falling back to
 * defaults below — change the password immediately after first login.
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  const email = process.env.ADMIN_EMAIL || 'admin@company.com';
  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`Admin user already exists: ${email}`);
    process.exit(0);
  }

  const admin = await User.create({
    name: process.env.ADMIN_NAME || 'System Admin',
    email,
    password: process.env.ADMIN_PASSWORD || 'ChangeMe123!',
    role: 'admin',
  });

  console.log(`Admin user created: ${admin.email}`);
  console.log('Log in and change this password immediately.');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
