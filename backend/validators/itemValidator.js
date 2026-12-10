const allowedStatuses = ["Lost", "Found"];

const allowedCategories = [
    "Electronics",
    "Documents",
    "Bags",
    "Clothing",
    "Accessories",
    "Books",
    "Personal Items",
    "Other",
];

export function validateItem(data) {
    const errors = [];

    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return {
            valid: false,
            errors: ["Invalid request body."],
        };
    }

    const {
        name,
        category,
        description = "",
        color = "",
        location,
        status,
        date = "",
    } = data;

    // Validate item name
    if (
        typeof name !== "string" ||
        !name.trim() ||
        name.trim().length > 100
    ) {
        errors.push("Item name is required and must be under 100 characters.");
    }

    // Validate category
    if (!allowedCategories.includes(category)) {
        errors.push("Select a valid item category.");
    }

    // Validate location
    if (
        typeof location !== "string" ||
        !location.trim() ||
        location.trim().length > 150
    ) {
        errors.push("Enter a valid campus location.");
    }

    // Validate status
    if (!allowedStatuses.includes(status)) {
        errors.push("Status must be Lost or Found.");
    }

    // Validate optional description
    if (
        typeof description !== "string" ||
        description.length > 1000
    ) {
        errors.push("Description must be under 1000 characters.");
    }

    // Validate optional color
    if (
        typeof color !== "string" ||
        color.length > 50
    ) {
        errors.push("Colour must be under 50 characters.");
    }

    // Validate optional date
    if (
        date &&
        (
            typeof date !== "string" ||
            Number.isNaN(Date.parse(date))
        )
    ) {
        errors.push("Enter a valid date.");
    }

    return {
        valid: errors.length === 0,
        errors,
    };
}