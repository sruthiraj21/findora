import * as itemRepository from "../repositories/itemRepository.js";

export async function getMapItems() {
    const items = await itemRepository.getAllItems();

    return items
        .filter(
            (item) =>
                item.coordinates &&
                Number.isFinite(item.coordinates.latitude) &&
                Number.isFinite(item.coordinates.longitude)
        )
        .map((item) => ({
            id: item.id,
            name: item.name,
            status: item.status,
            category: item.category,
            location: item.location,
            coordinates: item.coordinates,
        }));
}