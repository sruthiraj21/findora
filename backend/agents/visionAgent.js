import { analyzeItemImage } from "../services/imageAnalysisService.js";

export async function runVisionAgent(imageData) {
    const analysis = await analyzeItemImage(imageData);

    return {
        agent: "Vision Agent",
        status: "Completed",
        analysis,
    };
}