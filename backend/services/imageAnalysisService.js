import ai, { GEMINI_MODEL } from "../config/gemini.js";

export async function analyzeItemImage({
    imageBase64,
    mimeType,
    description = "",
}) {
    if (!imageBase64 || !mimeType) {
        throw new Error("Image data and MIME type are required.");
    }

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
    ];

    if (!allowedTypes.includes(mimeType)) {
        throw new Error("Unsupported image format.");
    }

    const prompt = `
You are FINDORA's item vision assistant.

Analyze the uploaded object for lost-and-found identification.

Additional description: ${description}

Return JSON with these fields:
{
  "category": "item category",
  "color": "main visible colour",
  "objectType": "identified object",
  "visibleFeatures": ["feature 1", "feature 2"],
  "description": "short objective visual description",
  "uncertainties": ["uncertain observations"]
}

Only describe visible information.
Do not identify people or read private personal information.
Do not claim certainty when the image is unclear.
`;

    const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: [
            {
                role: "user",
                parts: [
                    { text: prompt },
                    {
                        inlineData: {
                            mimeType,
                            data: imageBase64,
                        },
                    },
                ],
            },
        ],
        config: {
            responseMimeType: "application/json",
        },
    });

    try {
        return JSON.parse(response.text);
    } catch {
        throw new Error("Gemini returned an invalid analysis response.");
    }
}