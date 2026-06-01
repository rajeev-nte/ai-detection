import axios from "axios";
import FormData from "form-data";

const BASE = () => process.env.FASTAPI_URL || "http://localhost:8000";

/**
 * File (image/video) ko FastAPI pe bhejo
 * file = multer memory storage ka file object { buffer, mimetype, originalname }
 */
export const forwardFile = async (endpoint, file) => {
    const form = new FormData();
    form.append("file", file.buffer, {
        filename: file.originalname,
        contentType: file.mimetype,
    });

    const response = await axios.post(`${BASE()}${endpoint}`, form, {
        headers: form.getHeaders(),
        timeout: 120_000,   // video ke liye 2 min timeout
        maxBodyLength: Infinity,
    });

    return response.data;
};

/**
 * JSON body FastAPI pe bhejo (text ke liye)
 */
export const forwardJSON = async (endpoint, body) => {
    const response = await axios.post(`${BASE()}${endpoint}`, body, {
        headers: { "Content-Type": "application/json" },
        timeout: 120_000,
    });
    return response.data;
};