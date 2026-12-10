export function handleError(error) {
    console.error("FINDORA Backend Error:", error);

    return {
        success: false,
        message: "Something went wrong. Please try again.",
    };
}