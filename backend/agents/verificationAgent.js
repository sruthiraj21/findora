import { createVerificationRequest } from "../services/verificationService.js";

export async function runVerificationAgent(data) {
    const request = await createVerificationRequest(data);

    return {
        agent: "Verification Agent",
        status: "Pending Human Review",
        request,
    };
}