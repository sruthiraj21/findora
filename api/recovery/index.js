import {
    methodNotAllowed,
    notImplemented,
} from "../_utils/response.js";

export default async function handler(req, res) {
    if (req.method === "GET") {
        return notImplemented(
            res,
            "Retrieve recovery records"
        );
    }

    if (req.method === "POST") {
        return notImplemented(
            res,
            "Create recovery request"
        );
    }

    if (req.method === "PATCH") {
        return notImplemented(
            res,
            "Update recovery status"
        );
    }

    return methodNotAllowed(res, ["GET", "POST", "PATCH"]);
}