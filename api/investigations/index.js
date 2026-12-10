import {
    methodNotAllowed,
    notImplemented,
} from "../_utils/response.js";

export default async function handler(req, res) {
    if (req.method === "GET") {
        return notImplemented(
            res,
            "Retrieve investigation records"
        );
    }

    return methodNotAllowed(res, ["GET"]);
}