import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";
import {
  initialAnimals,
  initialCampaigns,
  initialDonations,
  initialAdoptions,
  initialVolunteers,
  initialHomepageSections,
  initialPages,
  initialSettings,
  initialEnquiries,
} from "@/lib/mock-data";

export async function POST() {
  try {
    if (!adminDb) {
      return NextResponse.json({ ok: false, error: "Firebase Admin is not ready" }, { status: 500 });
    }

    const seedPayload: Record<string, any[]> = {
      animals: initialAnimals,
      campaigns: initialCampaigns,
      donations: initialDonations,
      adoptions: initialAdoptions,
      volunteers: initialVolunteers,
      homepage_sections: initialHomepageSections,
      pages: initialPages,
      settings: [initialSettings],
      enquiries: initialEnquiries,
    };

    let totalCount = 0;
    const batch = adminDb.batch();

    for (const [colName, items] of Object.entries(seedPayload)) {
      for (const item of items) {
        const id = item.id ? String(item.id) : adminDb.collection(colName).doc().id;
        const ref = adminDb.collection(colName).doc(id);
        batch.set(ref, { ...item, updatedAt: new Date().toISOString() }, { merge: true });
        totalCount++;
      }
    }

    await batch.commit();

    return NextResponse.json({
      ok: true,
      message: "Successfully seeded initial database to Firebase Firestore!",
      totalDocumentsSeeded: totalCount,
      collectionsSeeded: Object.keys(seedPayload),
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message }, { status: 500 });
  }
}

