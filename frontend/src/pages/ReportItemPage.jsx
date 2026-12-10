
import { useState } from "react";
import PageHeader from "./PageHeader";

const categories = [
    "Electronics",
    "Documents",
    "Bags",
    "Clothing",
    "Accessories",
    "Books",
    "Personal Items",
    "Other"
];

function ReportItemPage() {
    const [form, setForm] = useState({
        status: "Lost",
        name: "",
        category: "",
        description: "",
        color: "",
        location: "",
        date: ""
    });

    const [image, setImage] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    function handleImageChange(e) {
        const selectedImage = e.target.files?.[0];

        if (!selectedImage) {
            setImage(null);
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(selectedImage.type)) {
            setMessage("Please select a JPG, PNG, or WEBP image.");
            e.target.value = "";
            setImage(null);
            return;
        }

        if (selectedImage.size > 5 * 1024 * 1024) {
            setMessage("Image size must be less than 5 MB.");
            e.target.value = "";
            setImage(null);
            return;
        }

        setImage(selectedImage);
        setMessage("");
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (
            !form.name.trim() ||
            !form.category ||
            !form.location.trim()
        ) {
            setMessage("Please complete all required fields.");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            let imageData = null;

            if (image) {
                imageData = await new Promise((resolve, reject) => {
                    const reader = new FileReader();

                    reader.onload = () => resolve(reader.result);
                    reader.onerror = () => reject(
                        new Error("Unable to read the selected image.")
                    );

                    reader.readAsDataURL(image);
                });
            }

            const newReport = {
                id: Date.now().toString(),
                ...form,
                image: imageData,
                createdAt: new Date().toISOString()
            };

            const existingReports = JSON.parse(
                localStorage.getItem("findora_reports") || "[]"
            );

            existingReports.push(newReport);

            localStorage.setItem(
                "findora_reports",
                JSON.stringify(existingReports)
            );

            setMessage("Your report has been submitted successfully!");

            setForm({
                status: "Lost",
                name: "",
                category: "",
                description: "",
                color: "",
                location: "",
                date: ""
            });

            setImage(null);
            e.target.reset();

        } catch (error) {
            console.error("Report submission error:", error);
            setMessage(error.message || "Unable to save your report.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <PageHeader
                title="Report an Item"
                description="Provide details about the lost or found belonging."
            />

            <form
                onSubmit={handleSubmit}
                className="max-w-3xl space-y-6 rounded-2xl border bg-white p-8 shadow-sm"
            >
                <div>
                    <label className="mb-3 block font-semibold">
                        Report Type
                    </label>

                    <div className="grid grid-cols-2 gap-4">
                        {["Lost", "Found"].map((type) => (
                            <button
                                type="button"
                                key={type}
                                onClick={() =>
                                    setForm((previous) => ({
                                        ...previous,
                                        status: type
                                    }))
                                }
                                className={`rounded-xl border p-4 font-semibold ${form.status === type
                                        ? "border-violet-600 bg-violet-50 text-violet-700"
                                        : "border-gray-200"
                                    }`}
                            >
                                {type === "Lost" ? "🔍 Lost Item" : "🎒 Found Item"}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="mb-2 block font-medium">
                        Item Name *
                    </label>
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Example: Black backpack"
                        className="w-full rounded-xl border p-3 outline-none focus:border-violet-500"
                        required
                    />
                </div>

                <div>
                    <label className="mb-2 block font-medium">
                        Category *
                    </label>
                    <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        className="w-full rounded-xl border p-3"
                        required
                    >
                        <option value="">Select category</option>
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-2 block font-medium">
                        Description
                    </label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Describe the item and its identifying features..."
                        rows="4"
                        className="w-full rounded-xl border p-3"
                    />
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block font-medium">
                            Colour
                        </label>
                        <input
                            name="color"
                            value={form.color}
                            onChange={handleChange}
                            placeholder="Example: Black"
                            className="w-full rounded-xl border p-3"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium">
                            Date
                        </label>
                        <input
                            type="date"
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                            className="w-full rounded-xl border p-3"
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-2 block font-medium">
                        Location *
                    </label>
                    <input
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        placeholder="Where was it lost or found?"
                        className="w-full rounded-xl border p-3"
                        required
                    />
                </div>

                <div>
                    <label className="mb-2 block font-medium">
                        Upload Item Image
                        <span className="ml-2 text-sm font-normal text-gray-400">
                            (Optional)
                        </span>
                    </label>

                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageChange}
                        className="w-full rounded-xl border p-3"
                    />

                    <p className="mt-2 text-sm text-gray-500">
                        You can submit your report without an image.
                        Maximum image size: 5 MB.
                    </p>

                    {image && (
                        <p className="mt-2 text-sm text-green-600">
                            Selected: {image.name}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-violet-600 py-4 font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
                >
                    {loading ? "Submitting Report..." : "Submit Report"}
                </button>

                {message && (
                    <p className="rounded-lg bg-violet-50 p-4 text-sm text-violet-700">
                        {message}
                    </p>
                )}
            </form>
        </div>
    );
}

export default ReportItemPage;
