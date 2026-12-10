import { db } from "../config/firebase.js";

export async function createVerificationRequest(data) {
    if (!data.itemId || !data.claimDetails) {
        throw new Error("Item ID and claim details are required.");
    }

    const request = {
        itemId: data.itemId,

        // Private information. Never expose in public item responses.
        claimDetails: data.claimDetails,

        status: "Pending Review",
        createdAt: new Date().toISOString(),
    };

    const docRef = await db
        .collection("verificationRequests")
        .add(request);

    return {
        id: docRef.id,
        status: request.status,
    };
}

export async function getVerificationRequest(id) {
    const doc = await db
        .collection("verificationRequests")
        .doc(id)
        .get();

    if (!doc.exists) {
        return null;
    }

    return {
        id: doc.id,
        ...doc.data(),
    };
}