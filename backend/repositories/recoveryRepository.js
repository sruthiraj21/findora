import { db } from "../config/firebase.js";

const collection = db.collection("recoveries");

export async function createRecovery(data) {
    const docRef = collection.doc();

    const recovery = {
        ...data,
        id: docRef.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        history: [
            {
                status: data.status,
                timestamp: new Date().toISOString(),
            },
        ],
    };

    await docRef.set(recovery);

    return recovery;
}

export async function getRecoveryById(id) {
    const doc = await collection.doc(id).get();

    return doc.exists ? doc.data() : null;
}

export async function getAllRecoveries() {
    const snapshot = await collection
        .orderBy("createdAt", "desc")
        .limit(50)
        .get();

    return snapshot.docs.map((doc) => doc.data());
}

export async function updateRecovery(id, status) {
    const docRef = collection.doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
        return null;
    }

    const recovery = doc.data();

    const history = [
        ...(recovery.history || []),
        {
            status,
            timestamp: new Date().toISOString(),
        },
    ];

    await docRef.update({
        status,
        history,
        updatedAt: new Date().toISOString(),
    });

    return {
        ...recovery,
        status,
        history,
    };
}