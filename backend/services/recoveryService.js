import * as recoveryRepository from "../repositories/recoveryRepository.js";

const allowedStatuses = [
    "Potential Match Found",
    "Ownership Verification",
    "Verification Approved",
    "Ready for Collection",
    "Successfully Recovered",
];

export async function createRecovery(data) {
    if (!data.itemId || !data.matchId) {
        throw new Error("Item ID and Match ID are required.");
    }

    return recoveryRepository.createRecovery({
        itemId: data.itemId,
        matchId: data.matchId,
        status: "Potential Match Found",
    });
}

export async function getRecoveries() {
    return recoveryRepository.getAllRecoveries();
}

export async function updateRecoveryStatus(id, status) {
    if (!allowedStatuses.includes(status)) {
        throw new Error("Invalid recovery status.");
    }

    const recovery = await recoveryRepository.updateRecovery(
        id,
        status
    );

    if (!recovery) {
        throw new Error("Recovery record not found.");
    }

    return recovery;
}