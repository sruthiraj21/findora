
import { db } from "../config/firebase.js";

const collection = db.collection("items");

// Create a new item
export async function createItem(data) {
    const docRef = collection.doc();

    const item = {
        ...data,
        id: docRef.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    await docRef.set(item);

    return item;
}

// Get one item by ID
export async function getItemById(id) {
    const doc = await collection.doc(id).get();

    if (!doc.exists) {
        return null;
    }

    return {
        ...doc.data(),
        id: doc.id,
    };
}

// Get all items
export async function getAllItems(filters = {}) {
    let query = collection.orderBy("createdAt", "desc");

    if (filters.status) {
        query = query.where("status", "==", filters.status);
    }

    if (filters.category) {
        query = query.where("category", "==", filters.category);
    }

    const snapshot = await query.limit(50).get();

    return snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
    }));
}

// Update an item
export async function updateItem(id, updates) {
    const docRef = collection.doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
        return null;
    }

    const safeUpdates = {
        ...updates,
        id,
        updatedAt: new Date().toISOString(),
    };

    await docRef.update(safeUpdates);

    return {
        ...doc.data(),
        ...safeUpdates,
    };
}
