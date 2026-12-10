
import {
    sendResponse,
    methodNotAllowed,
} from "../_utils/response.js";

import {
    createItem,
    getItems,
} from "../../backend/services/itemService.js";

export default async function handler(req, res) {
    try {
        // GET: Retrieve all item reports
        if (req.method === "GET") {
            const items = await getItems();

            return sendResponse(
                res,
                200,
                true,
                "Items retrieved successfully.",
                items
            );
        }

        // POST: Create a new item report
        if (req.method === "POST") {
            const item = await createItem(req.body || {});

            return sendResponse(
                res,
                201,
                true,
                "Item reported successfully!",
                item
            );
        }

        return methodNotAllowed(res, ["GET", "POST"]);

    } catch (error) {
        console.error("Items API error:", error);

        return sendResponse(
            res,
            400,
            false,
            error.message || "Something went wrong."
        );
    }
}
