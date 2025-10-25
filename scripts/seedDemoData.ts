/*
  Seed demo data into MongoDB using the project's mongoose connector and models.
  Usage:
    npm install -D ts-node
    npx ts-node scripts/seedDemoData.ts

  This script will create sample users, events, notices, complaints, attendance, clubs and feedback if they don't already exist.
*/

import { connectToDatabase } from '../src/lib/mongoose';
import User from '../src/models/User';
import Event from '../src/models/Event';
import Notice from '../src/models/Notice';
import Complaint from '../src/models/Complaint';
import Attendance from '../src/models/Attendance';
import Club from '../src/models/Club';
import Feedback from '../src/models/Feedback';

async function main() {
  console.log('Connecting to DB...');
  await connectToDatabase();

  // Users
  const adminEmail = process.env.FIREBASE_SEED_ADMIN_EMAIL || 'admin123@gmail.com';
  const userEmail = process.env.FIREBASE_SEED_USER_EMAIL || 'rehansuman41008@gmail.com';

  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({ name: 'Campus Admin', email: adminEmail, role: 'faculty' });
    console.log('Created admin user:', adminEmail);
  }

  let user = await User.findOne({ email: userEmail });
  if (!user) {
    user = await User.create({ name: 'Demo Student', email: userEmail, role: 'student' });
    console.log('Created demo user:', userEmail);
  }

  // Events
  const evCount = await Event.countDocuments();
  if (evCount === 0) {
    await Event.create([
      { title: 'Tech Symposium', description: 'Inter-college tech symposium', startAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3), organizer: admin._id, published: true },
      { title: 'Club Fair', description: 'Meet the clubs', startAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 10), organizer: user._id, published: true },
    ]);
    console.log('Seeded events');
  }

  // Notices
  const nCount = await Notice.countDocuments();
  if (nCount === 0) {
    await Notice.create([
      { title: 'Holiday Notice', content: 'College will be closed next Monday', createdBy: admin._id, pinned: true },
      { title: 'Library Timing', content: 'Library open 8am-8pm', createdBy: admin._id },
    ]);
    console.log('Seeded notices');
  }

  // Clubs
  const cCount = await Club.countDocuments();
  if (cCount === 0) {
    await Club.create([
      { name: 'Robotics Club', description: 'Robotics projects and workshops', admins: [admin._id], members: [user._id] },
      { name: 'Coding Club', description: 'Hackathons and coding sessions', admins: [user._id], members: [user._id] },
    ]);
    console.log('Seeded clubs');
  }

  // Complaints
  const compCount = await Complaint.countDocuments();
  if (compCount === 0) {
    await Complaint.create([
      { title: 'WiFi not working', description: 'Hostel wifi is down since morning', type: 'hostel', raisedBy: user._id, status: 'open' },
      { title: 'Projector issue', description: 'Projector in A-Block classroom flickers', type: 'infrastructure', raisedBy: user._id, status: 'in-progress' },
    ]);
    console.log('Seeded complaints');
  }

  // Attendance
  const attCount = await Attendance.countDocuments();
  if (attCount === 0) {
    await Attendance.create([
      { user: user._id, date: new Date(), present: true },
      { user: user._id, date: new Date(Date.now() - 1000 * 60 * 60 * 24), present: false, note: 'Sick' },
    ]);
    console.log('Seeded attendance');
  }

  // Feedback
  const fbCount = await Feedback.countDocuments();
  if (fbCount === 0) {
    await Feedback.create([
      { title: 'Cafeteria Menu', message: 'Can we have more veg options?', user: user._id },
    ]);
    console.log('Seeded feedback');
  }

  console.log('Demo data seeding complete.');
  process.exit(0);
}

main().catch((err) => { console.error(err); process.exit(1); });
