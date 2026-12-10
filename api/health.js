export default function handler(req, res) {
    res.status(200).json({
        success: true,
        message: "FINDORA backend is running successfully",
        status: "Online"
    });
}