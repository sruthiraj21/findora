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
            "Item ID is required"
        );
    }

    if (req.method === "GET") {
        return notImplemented(res, "Retrieve item details");
    }

    if (req.method === "PATCH") {
        return notImplemented(res, "Update item details");
    }

    if (req.method === "DELETE") {
        return notImplemented(res, "Delete item report");
    }

    return methodNotAllowed(res, ["GET", "PATCH", "DELETE"]);
}