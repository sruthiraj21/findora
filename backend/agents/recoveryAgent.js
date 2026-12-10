import { createRecovery } from "../services/recoveryService.js";

export async function runRecoveryAgent(data) {
    const recovery = await createRecovery(data);

    return {
        agent: "Recovery Agent",
        status: "Completed",
        recovery,
    };
}