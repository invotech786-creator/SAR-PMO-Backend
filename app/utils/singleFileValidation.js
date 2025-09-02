import multer from 'multer';

// Configure multer with file validation
const storage = multer.memoryStorage();

const createFileFilter = (allowedTypes = defaultAllowedTypes, allowedTypesWritten = 'JPG, PNG, PDF, ZIP, RAR') => {
    return (req, file, cb) => {
        cb(null, true);
        if (allowedTypes.includes(file.mimetype)) {
        } else {
            // Create a custom error for invalid file type
            const error = new Error(req.__('validation.invalid_file_type', {
                field: req.__('fields.attachment_field'),
                types: allowedTypesWritten
            }));
            error.code = 'INVALID_FILE_TYPE';
            cb(error, false);
        }
    };
}

const defaultAllowedTypes = [
    'image/jpeg',
    'image/png',
    'application/pdf',
    'application/zip',
    'application/x-rar-compressed',
    'application/octet-stream',
    'application/x-zip-compressed',
    'multipart/x-zip'
];

export const validateSingleFile = (fieldName, maxSizeMB = 20, isRequired = false, allowedTypes, allowedTypesWritten) => {
    const upload = multer({
        storage: storage,
        fileFilter: createFileFilter(allowedTypes, allowedTypesWritten),
        limits: {
            fileSize: maxSizeMB * 1024 * 1024,
            files: 1
        }
    });

    return (req, res, next) => {
        upload.single(fieldName)(req, res, (err) => {
            if (err) {
                return next(err);
            }

            // Check if file is required but not provided
            if (isRequired && !req.file) {
                return res.status(400).json({
                    error: `File attachment is required for field: ${fieldName}`
                });
            }

            next();
        });
    };
};

// Middleware to handle multer errors
export const handleMulterError = (error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                success: false,
                message: req.__('messages.file_too_large')
            });
        }
        if (error.code === 'LIMIT_FILE_COUNT') {
            return res.status(400).json({
                success: false,
                message: req.__('messages.too_many_files')
            });
        }
        if (error.code === 'LIMIT_UNEXPECTED_FILE') {
            return res.status(400).json({
                success: false,
                message: req.__('messages.unexpected_file_field')
            });
        }
    }

    if (error && error.code === 'INVALID_FILE_TYPE') {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    next(error);
};