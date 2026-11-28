import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";

export async function GET() {
  try {
    if (!adminDb) {
      return NextResponse.json({ ok: false, error: "Firebase Admin is not ready" }, { status: 500 });
    }

    const collections = [
      "animals",
      "campaigns",
      "donations",
      "rescues",
      "adoptions",
      "volunteers",
      "enquiries",
      "settings",
      "homepage_sections",
    ];

    const data: Record<string, any[]> = {};

    for (const colName of collections) {
      const snap = await adminDb.collection(colName).get();
      data[colName] = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    }

    return NextResponse.json({ ok: true, data });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    if (!adminDb) {
      return NextResponse.json({ ok: false, error: "Firebase Admin is not ready" }, { status: 500 });
    }

    const body = await req.json();
    const { action, collection, docId, data, seedPayload } = body;

    // Direct collection seed / migration
    if (action === "seed" && seedPayload) {
      const batch = adminDb.batch();
      let count = 0;

      for (const [colName, items] of Object.entries(seedPayload as Record<string, any[]>)) {
        for (const item of items) {
          const id = item.id ? String(item.id) : adminDb.collection(colName).doc().id;
          const ref = adminDb.collection(colName).doc(id);
          batch.set(ref, { ...item, updatedAt: new Date().toISOString() }, { merge: true });
          count++;
        }
      }

      await batch.commit();
      return NextResponse.json({ ok: true, seededCount: count });
    }

    // Set or update a specific document
    if (action === "set" && collection && docId && data) {
      await adminDb.collection(collection).doc(String(docId)).set(
        { ...data, updatedAt: new Date().toISOString() },
        { merge: true }
      );
      return NextResponse.json({ ok: true });
    }

    // Add a new document (e.g. SOS report, adoption, donation, volunteer)
    if (action === "add" && collection && data) {
      const id = data.id ? String(data.id) : adminDb.collection(collection).doc().id;
      await adminDb.collection(collection).doc(id).set(
        { ...data, id, createdAt: data.createdAt || new Date().toISOString() },
        { merge: true }
      );
      return NextResponse.json({ ok: true, id });
    }

    // Delete a document
    if (action === "delete" && collection && docId) {
      await adminDb.collection(collection).doc(String(docId)).delete();
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: false, error: "Invalid action or parameters" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message }, { status: 500 });
  }
}

