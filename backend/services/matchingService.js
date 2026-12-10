import * as itemRepository from "../repositories/itemRepository.js";
import * as matchRepository from "../repositories/matchRepository.js";

function calculateSimilarity(lostItem, foundItem) {
    const factors = [];

    if (
        lostItem.category.toLowerCase() ===
        foundItem.category.toLowerCase()
    ) {
        factors.push("Same category");
    }

    if (
        lostItem.color.toLowerCase() ===
        foundItem.color.toLowerCase()
    ) {
        factors.push("Same colour");
    }

    const lostWords = lostItem.name.toLowerCase().split(/\s+/);
    const foundWords = foundItem.name.toLowerCase().split(/\s+/);

    const commonWords = lostWords.filter(
        (word) => foundWords.includes(word)
    );

    if (commonWords.length > 0) {
        factors.push("Similar item names");
    }

    if (lostItem.location === foundItem.location) {
        factors.push("Same reported location");
    }

    return {
        factors,
        score: factors.length,
    };
}

export async function findMatches(itemId) {
    const reportedItem = await itemRepository.getItemById(itemId);

    if (!reportedItem) {
        throw new Error("Reported item not found.");
    }

    const oppositeStatus =
        reportedItem.status === "Lost" ? "Found" : "Lost";

    const candidates = await itemRepository.getAllItems({
        status: oppositeStatus,
    });

    const results = [];

    for (const candidate of candidates) {
        if (candidate.id === itemId) continue;

        const comparison = calculateSimilarity(
            reportedItem,
            candidate
        );

        if (comparison.score >= 2) {
            const match = await matchRepository.createMatch({
                lostItemId:
                    reportedItem.status === "Lost"
                        ? reportedItem.id
                        : candidate.id,

                foundItemId:
                    reportedItem.status === "Found"
                        ? reportedItem.id
                        : candidate.id,

                similarityFactors: comparison.factors,
                score: comparison.score,
                status: "Pending Review",
            });

            results.push(match);
        }
    }

    return results;
}