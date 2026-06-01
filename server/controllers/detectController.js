import { forwardFile, forwardJSON } from "../config/proxy.js";

// ── Text ─────────────────────────────────────────────────────────
export const detectText = async (req, res, next) => {
    const { text } = req.body;
    if (!text || !text.trim()) {
        return res.status(400).json({ error: "text field required hai." });
    }

    try {
        const result = await forwardJSON("/detect/text", { text });
        res.json({ success: true, ...result });
    } catch (err) {
        next(err);
    }
}; // <-- Fixed missing closing brace here

// ── Image ────────────────────────────────────────────────────────
export const detectImage = async (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({ error: "Image file upload karo (field name: file)." });
    }

    try {
        const result = await forwardFile("/detect/image", req.file);
        res.json({ success: true, filename: req.file.originalname, ...result });
    } catch (err) {
        next(err);
    }
};

// ── Video ────────────────────────────────────────────────────────
export const detectVideo = async (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({ error: "Video file upload karo (field name: file)." });
    }

    try {
        const result = await forwardFile("/detect/video", req.file);
        res.json({ success: true, filename: req.file.originalname, ...result });
    } catch (err) {
        next(err);
    }
};