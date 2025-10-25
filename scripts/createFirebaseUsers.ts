/*
 * Script to create seed Firebase users using the Firebase Admin SDK.
 * Usage:
 * 1. Create a Firebase service account JSON and set FIREBASE_SERVICE_ACCOUNT_PATH in your environment (or pass as env var)
 * 2. Set the seed env vars: FIREBASE_SEED_ADMIN_EMAIL, FIREBASE_SEED_ADMIN_PASS, FIREBASE_SEED_USER_EMAIL, FIREBASE_SEED_USER_PASS
 * 3. Run: node ./scripts/createFirebaseUsers.ts (you may need ts-node or compile to JS)
 *
 * Note: This script reads credentials from env vars and does NOT hardcode secrets in the repo.
 */

import fs from 'fs';
import path from 'path';
import admin from 'firebase-admin';

async function main() {
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
  if (!serviceAccountPath) {
    console.error('FIREBASE_SERVICE_ACCOUNT_PATH is required to run this script.');
    process.exit(1);
  }

  const abs = path.isAbsolute(serviceAccountPath) ? serviceAccountPath : path.join(process.cwd(), serviceAccountPath);
  if (!fs.existsSync(abs)) {
    console.error('Service account JSON not found at', abs);
    process.exit(1);
  }

  const raw = fs.readFileSync(abs, 'utf-8');
  const serviceAccount = JSON.parse(raw);

  admin.initializeApp({ credential: admin.credential.cert(serviceAccount as admin.ServiceAccount) });

  const adminEmail = process.env.FIREBASE_SEED_ADMIN_EMAIL;
  const adminPass = process.env.FIREBASE_SEED_ADMIN_PASS;
  const userEmail = process.env.FIREBASE_SEED_USER_EMAIL;
  const userPass = process.env.FIREBASE_SEED_USER_PASS;

  if (!adminEmail || !adminPass || !userEmail || !userPass) {
    console.error('Please set FIREBASE_SEED_ADMIN_EMAIL, FIREBASE_SEED_ADMIN_PASS, FIREBASE_SEED_USER_EMAIL, FIREBASE_SEED_USER_PASS in env.');
    process.exit(1);
  }

  async function createIfNotExists(email: string, password: string, customClaims?: any) {
    try {
      const existing = await admin.auth().getUserByEmail(email).catch(()=>null);
      if (existing) {
        console.log('User already exists:', email);
        if (customClaims) {
          await admin.auth().setCustomUserClaims(existing.uid, customClaims);
          console.log('Updated claims for', email);
        }
        return;
      }

      const u = await admin.auth().createUser({ email, password });
      console.log('Created user', email, u.uid);
      if (customClaims) {
        await admin.auth().setCustomUserClaims(u.uid, customClaims);
        console.log('Set custom claims for', email);
      }
    } catch (err) {
      console.error('Failed to create user', email, err);
    }
  }

  await createIfNotExists(adminEmail, adminPass, { role: 'admin' });
  await createIfNotExists(userEmail, userPass, { role: 'student' });

  console.log('Done.');
  process.exit(0);
}

main();
