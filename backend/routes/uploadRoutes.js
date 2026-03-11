import path from 'path';
import express from 'express';
import multer from 'multer';

const router = express.Router();

// Set up multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Directory to save uploaded files
  },
  filename: (req, file, cb) => {
    cb(null, `${file.fieldname}-${Date.now()}-${path.extname(file.originalname)}`); // Unique filename with original extension
  },
});

function checkFileType(file, cb) {
  const filetypes = /jpeg|jpg|png|gif/; // Allowed file types
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb('Images Only!'); // Reject files that are not images
  }
}

const upload = multer({
  storage,
});

// Route to handle file upload
router.post('/', upload.single('image'), (req, res) => {
   res.send({ message: 'File uploaded successfully', 
    image: `/${req.file.path}`,
});
});


export default router;