'use strict';
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Define the local folder where uploads will be stored
const UPLOAD_DIR = path.join(__dirname, '../../uploads');

// Ensure upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Local file storage using multer.diskStorage
const _fileStorage = (type) => {
  console.log("Received type:", type); // ✅ Debug log

  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, UPLOAD_DIR); // Local uploads folder
    },
    filename: function (req, file, cb) {
      const uniqueName = Date.now() + '-' + file.originalname;
      cb(null, uniqueName);
    },
  });

  return multer({ storage: storage });
};

// Exported upload middleware function
const uploadFile = (type) => {
  return _fileStorage(type); // Pass type correctly
};


// Just simplify the export
const uploadMultipleFile = () => {
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, UPLOAD_DIR);
    },
    filename: function (req, file, cb) {
      const uniqueName = Date.now() + '-' + file.originalname;
      cb(null, uniqueName);
    },
  });

  return multer({ storage });
};


module.exports = {
  uploadFile,
  uploadMultipleFile
};
