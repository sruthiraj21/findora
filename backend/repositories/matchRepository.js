import { db } from "../config/firebase.js";

const collection = db.collection("matches");

export async function createMatch(data) {
    const docRef = collection.doc();

    const match = {
        ...data,
        id: docRef.id,
        createdAt: new Date().toISOString(),
    };

    await docRef.set(match);

    return match;
}

export async function getAllMatches() {
    const snapshot = await collection
        .orderBy("createdAt", "desc")
        .limit(50)
        .get();

    return snapshot.docs.map((doc) => doc.data());
}

export async function getMatchById(id) {
    const doc = await collection.doc(id).get();

    return doc.exists ? doc.data() : null;
}

export async function updateMatch(id, updates) {
    const docRef = collection.doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
        return null;
    }

    await docRef.update(updates);

    return {
        ...doc.data(),
        ...updates,
    };
}