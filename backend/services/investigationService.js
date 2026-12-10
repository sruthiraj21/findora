import { db } from "../config/firebase.js";

export async function createInvestigation(data) {
    const investigation = {
        itemId: data.itemId,
        agent: data.agent,
        action: data.action,
        result: data.result,
        createdAt: new Date().toISOString(),
    };

    const docRef = await db
        .collection("investigations")
        .add(investigation);

    return {
        id: docRef.id,
        ...investigation,
    };
}

export async function getInvestigations() {
    const snapshot = await db
        .collection("investigations")
        .orderBy("createdAt", "desc")
        .limit(50)
        .get();

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    }));
}