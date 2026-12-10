import {
    sendResponse,
    methodNotAllowed,
    notImplemented,
} from "../_utils/response.js";

export default async function handler(req, res) {
    const { id } = req.query;

    if (!id) {
        return sendResponse(
            res,
            400,
            false,
            "Match ID is required"
        );
    }

    if (req.method === "GET") {
        return notImplemented(res, "Retrieve match details");
    }

    if (req.method === "PATCH") {
        return notImplemented(res, "Update match status");
    }

    return methodNotAllowed(res, ["GET", "PATCH"]);
}