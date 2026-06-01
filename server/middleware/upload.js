import multer from "multer";

// Memory storage — file disk pe save nahi hoga, seedha FastAPI ko jayega
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowed = [
    "image/jpeg", "image/png", "image/webp", "image/gif",
    "video/mp4", "video/mpeg", "video/quicktime", "video/webm",
  ];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`File type allowed nahi hai: ${file.mimetype}`), false);
  }
};

const maxMB = parseInt(process.env.MAX_FILE_SIZE_MB) || 100;

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: maxMB * 1024 * 1024 },
});

export default upload;