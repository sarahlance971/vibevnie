import admin from "firebase-admin";
import dotenv from "dotenv";
dotenv.config();

// import * as path from "path";

const initializeFirebase = () => {
  try {
    if (admin.apps.length === 0) {
      const cert = {
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      };

      admin.initializeApp({
        credential: admin.credential.cert(cert),
      });
    }
  } catch (error) {
    console.error("❌ Firebase Admin initialization error:", error);
    throw error;
  }
};

initializeFirebase();

export const db = admin.firestore();
export default admin;
