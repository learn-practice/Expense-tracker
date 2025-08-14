const multer = require("multer");
const uploadPath = "/projects_MERN/Expense tracker/backend/uploads";
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

// file filter

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpg", "image/png", "image/jpeg"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only .jpeg,.jpg,.png formate are allowed"), false);
  }
};

const upload = multer({ storage, fileFilter });

module.exports = upload;
