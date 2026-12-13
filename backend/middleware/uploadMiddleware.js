import multer from "multer";
import path from "path";
import fs from "fs"; // ⬅️ fs মডিউল যুক্ত করা হলো

// ⬇️ ফোল্ডারটি না থাকলে অটোমেটিক তৈরি করে নেবে ⬇️
const uploadDir = "uploads/";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadDir);
  },
  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });
export default upload;