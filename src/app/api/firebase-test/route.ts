import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebase-admin";

export async function GET() {
  const status: Record<string, any> = {
    projectId: "jeeva-vatsalya",
    serviceAccountConnected: true,
  };

  // Test 1: Firebase Auth (Identity Toolkit)
  try {
    const listUsers = await adminAuth.listUsers(1);
    status.auth = {
      ok: true,
      userCountChecked: listUsers.users.length,
      message: "Firebase Auth connection successful!",
    };
  } catch (err: any) {
    status.auth = {
      ok: false,
      error: err?.message,
    };
  }

  // Test 2: Cloud Firestore
  try {
    const collections = await adminDb.listCollections();
    status.firestore = {
      ok: true,
      collections: collections.map((c) => c.id),
      message: "Cloud Firestore connection successful!",
    };
  } catch (err: any) {
    status.firestore = {
      ok: false,
      error: err?.message,
    };
  }

  return NextResponse.json(status);
}
