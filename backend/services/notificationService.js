import { db } from "../config/firebase.js";

export async function createNotification(data) {
    if (!data.title || !data.message) {
        throw new Error("Notification title and message are required.");
    }

    const notification = {
        title: data.title,
        message: data.message,
        type: data.type || "General",
        read: false,
        createdAt: new Date().toISOString(),
    };

    const docRef = await db
        .collection("notifications")
        .add(notification);

    return {
        id: docRef.id,
        ...notification,
    };
}

export async function getNotifications() {
    const snapshot = await db
        .collection("notifications")
        .orderBy("createdAt", "desc")
        .limit(50)
        .get();

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    }));
}