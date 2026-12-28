import multer from "multer";

const storage = multer.diskStorage({
  destination: "uploads/thumbnails",
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now();
    let ext = file.originalname.substring(
      file.originalname.lastIndexOf("."),
      file.originalname.length,
    );
    cb(null, uniqueSuffix + ext);
  },
});

const fileFilter = (req, file, cb) => {
  if (
    !file.mimetype.includes("jpeg") &&
    !file.mimetype.includes("jpg") &&
    !file.mimetype.includes("png")
  ) {
    return cb(new Error("Only JPG/JPEG/PNG images are allowed"));
  }
  cb(null, true);
};

const maxSize = 1024 * 1024 * 2;

export const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: maxSize },
});
