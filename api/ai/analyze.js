import {
    sendResponse,
    methodNotAllowed,
    notImplemented,
} from "../_utils/response.js";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return methodNotAllowed(res, ["POST"]);
    }

    return notImplemented(
        res,
        "Gemini AI item analysis"
    );
}