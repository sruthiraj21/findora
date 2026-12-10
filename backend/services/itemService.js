import * as itemRepository from "../repositories/itemRepository.js";
import { validateItem } from "../validators/itemValidator.js";

export async function createItem(data) {
    const validation = validateItem(data);

    if (!validation.valid) {
        throw new Error(validation.errors.join(" "));
    }

    const itemData = {
        name: data.name.trim(),
        category: data.category,
        description: (data.description || "").trim(),
        color: (data.color || "").trim(),
        date: data.date || null,
        status: data.status,
        imageUrl: data.imageUrl || null,
        coordinates: data.coordinates || null,
        aiAnalysis: null,
        reportStatus: "Pending Review",
    };

    return itemRepository.createItem(itemData);
}

export async function getItems(filters = {}) {
    return itemRepository.getAllItems(filters);
}

export async function getItem(id) {
    if (!id) {
        throw new Error("Item ID is required.");
    }

    const item = await itemRepository.getItemById(id);

    if (!item) {
        throw new Error("Item not found.");
    }

    return item;
}

export async function updateItem(id, updates) {
    const allowedFields = [
        "name",
        "description",
        "color",
        "location",
        "imageUrl",
        "coordinates",
    ];

    const safeUpdates = {};

    for (const field of allowedFields) {
        if (updates[field] !== undefined) {
            safeUpdates[field] = updates[field];
        }
    }

    if (Object.keys(safeUpdates).length === 0) {
        throw new Error("No valid fields to update.");
    }

    const item = await itemRepository.updateItem(id, safeUpdates);

    if (!item) {
        throw new Error("Item not found.");
    }

    return item;
}