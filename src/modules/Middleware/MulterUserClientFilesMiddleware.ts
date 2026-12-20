import multer from 'multer';

const storage = multer.memoryStorage();

export const uploadUserClientFile = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // Isso é o mesmo que 10MB
  },
  fileFilter: (_req, file, callback) => {
    const allowedMimeTypes = ['image/png', 'image/jpeg'];

    if (!allowedMimeTypes.includes(file.mimetype)) {
      return callback(new multer.MulterError('LIMIT_UNEXPECTED_FILE'));
    }

    callback(null, true);
  },
});
