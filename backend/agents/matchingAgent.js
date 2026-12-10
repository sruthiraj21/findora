import { findMatches } from "../services/matchingService.js";

export async function runMatchingAgent(itemId) {
    const matches = await findMatches(itemId);

    return {
        agent: "Matching Agent",
        status: "Completed",
        matchesFound: matches.length,
        matches,
    };
}