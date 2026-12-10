import { runMatchingAgent } from "./matchingAgent.js";
import { createInvestigation } from "../services/investigationService.js";

export async function runDetectiveAgent(itemId) {
    const result = await runMatchingAgent(itemId);

    await createInvestigation({
        itemId,
        agent: "Detective Agent",
        action: "Coordinated item investigation",
        result: {
            matchesFound: result.matchesFound,
        },
    });

    return {
        agent: "Detective Agent",
        status: "Completed",
        result,
    };
}