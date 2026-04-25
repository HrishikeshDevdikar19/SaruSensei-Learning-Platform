const admin = require('firebase-admin');

// We strictly require a serviceAccountKey.json for production
let db = null;
let auth = null;
const isMock = false;

try {
  const serviceAccount = require('../serviceAccountKey.json');
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
  db = admin.firestore();
  auth = admin.auth();
  console.log("🔥 Firebase Admin Initialized successfully.");
} catch (error) {
  console.error("❌ CRITICAL: Failed to initialize Firebase Admin. Please ensure serviceAccountKey.json exists in the backend directory.", error.message);
  // Do not crash the app immediately so the dev server stays alive, 
  // but any auth requests will throw 500s.
}

module.exports = { admin, db, auth, isMock };
