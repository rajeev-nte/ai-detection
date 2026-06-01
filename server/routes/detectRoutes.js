import express from "express";
import upload from "../middleware/upload.js";
import { detectText, detectImage, detectVideo } from "../controllers/detectController.js";

const router = express.Router();

router.post("/text", detectText);
router.post("/image", upload.single("file"), detectImage);
router.post("/video", upload.single("file"), detectVideo);

export default router;