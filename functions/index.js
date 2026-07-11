const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const admin = require("firebase-admin");

admin.initializeApp();
const db = admin.firestore();

/**
 * Called by the client when a child finishes a kingdom's quiz.
 * Recomputes XP / crystals / completion server-side so scores can't
 * be forged from the client, and writes the result to the child's
 * private progress subcollection.
 */
exports.submitQuizResult = onCall(async (request) => {
  const uid = request.auth && request.auth.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Connexion requise.");

  const { profileId, kingdomId, level, answers } = request.data || {};
  if (!profileId || !kingdomId || !level || !Array.isArray(answers)) {
    throw new HttpsError("invalid-argument", "Paramètres de quiz manquants.");
  }

  const profileRef = db.collection("profiles").doc(profileId);
  const profileSnap = await profileRef.get();
  if (!profileSnap.exists || profileSnap.data().ownerUid !== uid) {
    throw new HttpsError("permission-denied", "Ce profil ne vous appartient pas.");
  }

  const questionsSnap = await db
    .collection("kingdoms").doc(kingdomId)
    .collection("questions")
    .where("level", "==", level)
    .get();

  const questions = questionsSnap.docs.map((d) => d.data());
  if (questions.length === 0) {
    throw new HttpsError("not-found", "Aucune question trouvée pour ce royaume/niveau.");
  }

  let score = 0;
  questions.forEach((q, i) => {
    if (answers[i] === q.a) score += 1;
  });

  const gainedXp = score * 20;
  const gainedCrystals = score * 3;

  const progressRef = profileRef.collection("progress").doc(kingdomId);
  const isNewKingdom = !(await progressRef.get()).exists;

  await db.runTransaction(async (tx) => {
    tx.set(progressRef, {
      score,
      total: questions.length,
      level,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    tx.update(profileRef, {
      xp: admin.firestore.FieldValue.increment(gainedXp),
      crystals: admin.firestore.FieldValue.increment(gainedCrystals),
    });
  });

  return { score, total: questions.length, gainedXp, gainedCrystals, isNewKingdom };
});

/**
 * Creates the default profile document fields when a new child
 * profile is added, so the client never has to set XP/crystals to 0
 * itself (keeps those fields authoritative on the server).
 */
exports.onProfileCreated = onDocumentCreated("profiles/{profileId}", async (event) => {
  const snap = event.data;
  if (!snap) return;
  await snap.ref.set({ xp: 0, crystals: 0, createdAt: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });
});
