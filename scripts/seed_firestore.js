/**
 * scripts/seed_firestore.js
 *
 * Imports content/*.json (questions) and stories/stories.json into Firestore.
 * This is how a content team scales the question bank from hundreds to
 * thousands over time: edit/extend the JSON files (or generate them from
 * a spreadsheet/CMS export), then re-run this script.
 *
 * Usage:
 *   1. Create a Firebase project and download a service-account key:
 *      Firebase Console > Project settings > Service accounts > Generate new private key
 *   2. Save it as scripts/serviceAccountKey.json (already .gitignored — never commit it)
 *   3. npm install firebase-admin --prefix scripts
 *   4. node scripts/seed_firestore.js
 */

const fs = require("fs");
const path = require("path");
const admin = require("firebase-admin");

const serviceAccountPath = path.join(__dirname, "serviceAccountKey.json");
if (!fs.existsSync(serviceAccountPath)) {
  console.error(
    "Missing scripts/serviceAccountKey.json.\n" +
    "Download it from Firebase Console > Project settings > Service accounts,\n" +
    "and place it at scripts/serviceAccountKey.json (it is gitignored)."
  );
  process.exit(1);
}

admin.initializeApp({ credential: admin.credential.cert(require(serviceAccountPath)) });
const db = admin.firestore();

const CONTENT_DIR = path.join(__dirname, "..", "content");
const STORIES_FILE = path.join(__dirname, "..", "stories", "stories.json");

async function seedKingdoms() {
  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".json"));
  let total = 0;

  for (const file of files) {
    const kingdomId = path.basename(file, ".json");
    const levels = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8"));

    await db.collection("kingdoms").doc(kingdomId).set({ id: kingdomId }, { merge: true });

    let batch = db.batch();
    let opsInBatch = 0;

    for (const [level, questions] of Object.entries(levels)) {
      for (const q of questions) {
        const ref = db.collection("kingdoms").doc(kingdomId).collection("questions").doc(q.id);
        batch.set(ref, { ...q, level });
        total += 1;
        opsInBatch += 1;
        if (opsInBatch >= 400) {
          await batch.commit();
          batch = db.batch();
          opsInBatch = 0;
        }
      }
    }
    if (opsInBatch > 0) await batch.commit();
    console.log(`  ${kingdomId}: imported`);
  }

  console.log(`Kingdoms + questions imported: ${total} questions across ${files.length} kingdoms.`);
}

async function seedStories() {
  const stories = JSON.parse(fs.readFileSync(STORIES_FILE, "utf-8"));
  const batch = db.batch();
  for (const s of stories) {
    batch.set(db.collection("stories").doc(s.id), s);
  }
  await batch.commit();
  console.log(`Stories imported: ${stories.length}`);
}

(async () => {
  console.log("Seeding Firestore from local content...");
  await seedKingdoms();
  await seedStories();
  console.log("Done.");
  process.exit(0);
})().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
