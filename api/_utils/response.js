export function sendResponse(
    res,
    status,
    success,
    message,
    data = null
) {
    return res.status(status).json({
        success,
        message,
        data,
    });
}

export function methodNotAllowed(res, allowedMethods) {
    res.setHeader("Allow", allowedMethods);

    return sendResponse(
        res,
        405,
        false,
        "Method not allowed"
    );
}

export function notImplemented(res, feature) {
    return sendResponse(
        res,
        501,
        false,
        `${feature} is not implemented yet.`,
    );
}