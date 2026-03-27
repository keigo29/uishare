import * as admin from 'firebase-admin';

// Protect against multiple initializations
if (!admin.apps.length) {
  try {
    const projectId = process.env.FIREBASE_PROJECT_ID || 'dummy-project-id';
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL || 'dummy@dummy.com';
    const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n') || '-----BEGIN PRIVATE KEY-----\ndummy\n-----END PRIVATE KEY-----';

    admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        // The private key must be handled correctly if it contains escaped newlines
        privateKey,
      }),
    });
  } catch (error) {
    console.error('Firebase admin initialization error', error);
  }
}

export const adminDb = admin.firestore();
export const adminAuth = admin.auth();
export const adminStorage = adminStorageFallback();

function adminStorageFallback() {
  try {
    return admin.storage();
  } catch {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return null as any;
  }
}
