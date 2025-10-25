import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const clientCredentials = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function initFirebase() {
  if (!clientCredentials.apiKey) {
    // Not configured; return null to let callers handle it.
    return null;
  }

  // Initialize app if not already
  if (!getApps().length) {
    initializeApp(clientCredentials as any);
  } else {
    try {
      getApp();
    } catch (e) {
      initializeApp(clientCredentials as any);
    }
  }

  return getAuth();
}

export const firebaseAuth = initFirebase();
export default { firebaseAuth };
