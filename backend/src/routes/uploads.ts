import { Router } from "express";
import multer from "multer";
import path from "path";
import { Request, Response } from "express";
import { mkdir } from "fs/promises";

const router = Router();

// Configure multer for file uploads
const uploadsDir = path.join(process.cwd(), "uploads");

const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    try {
      await mkdir(uploadsDir, { recursive: true });
      cb(null, uploadsDir);
    } catch (error: any) {
      cb(error, uploadsDir);
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"));
    }
  },
});

// Upload single image
router.post("/single", upload.single("image"), (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: "No file uploaded" });
    }

    const imageUrl = `/uploads/${req.file.filename}`;
    res.status(200).json({
      success: true,
      imageUrl,
      filename: req.file.filename,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Upload multiple images
router.post("/multiple", (req: Request, res: Response) => {
  upload.array("images", 4)(req, res, (err) => {
    if (err) {
      console.error("Multer error:", err);
      return res.status(400).json({ success: false, error: err.message || "File upload error" });
    }

    try {
      if (!req.files || (req.files as Express.Multer.File[]).length === 0) {
        return res.status(400).json({ success: false, error: "No files uploaded" });
      }

      const files = req.files as Express.Multer.File[];
      const imageUrls = files.map(file => `/uploads/${file.filename}`);

      res.status(200).json({
        success: true,
        imageUrls,
        filenames: files.map(file => file.filename),
      });
    } catch (error: any) {
      console.error("Upload error:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });
});

export default router;