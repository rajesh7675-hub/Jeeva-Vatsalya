import { getApps, initializeApp, cert, App } from "firebase-admin/app";
import { getFirestore, Firestore } from "firebase-admin/firestore";
import { getAuth, Auth } from "firebase-admin/auth";
import { getStorage, Storage } from "firebase-admin/storage";
import path from "path";
import fs from "fs";

let app: App | undefined;

if (!getApps().length) {
  try {
    const serviceAccountPath = path.join(process.cwd(), "serviceAccountKey.json");
    if (fs.existsSync(serviceAccountPath)) {
      const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, "utf-8"));
      app = initializeApp({
        credential: cert(serviceAccount),
        storageBucket: `${serviceAccount.project_id}.appspot.com`,
      });
    } else if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
      app = initializeApp({
        credential: cert(serviceAccount),
        storageBucket: `${serviceAccount.project_id}.appspot.com`,
      });
    } else {
      app = initializeApp();
    }
  } catch (error) {
    console.error("Firebase admin initialization error:", error);
  }
} else {
  app = getApps()[0];
}

export const adminDb: Firestore = app ? getFirestore(app) : (null as unknown as Firestore);
export const adminAuth: Auth = app ? getAuth(app) : (null as unknown as Auth);
export const adminStorage: Storage = app ? getStorage(app) : (null as unknown as Storage);
