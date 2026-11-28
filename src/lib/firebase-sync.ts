// Helper for syncing mutations with Firebase Firestore via the /api/sync endpoint
export async function syncWithFirebase(payload: {
  action: "set" | "add" | "delete" | "seed";
  collection?: string;
  docId?: string;
  data?: any;
  seedPayload?: Record<string, any[]>;
}) {
  try {
    const res = await fetch("/api/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (err) {
    console.warn("Background Firebase sync skipped or offline:", err);
    return null;
  }
}

export async function fetchFromFirebase() {
  try {
    const res = await fetch("/api/sync");
    const json = await res.json();
    if (json.ok && json.data) {
      return json.data;
    }
  } catch (err) {
    console.warn("Could not fetch remote Firebase state, falling back to local:", err);
  }
  return null;
}

