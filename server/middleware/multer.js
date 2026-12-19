import multer from "multer";

const IMAGE_SIZE_LIMIT = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export const isAllowedImageMime = (mimeType) => ALLOWED_IMAGE_TYPES.has(mimeType);

export const isSupportedImageBuffer = (buffer) => {
    if (!Buffer.isBuffer(buffer)) return false;

    const isJpeg = buffer.length >= 3
        && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    const isPng = buffer.length >= 8
        && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    const isWebp = buffer.length >= 12
        && buffer.toString("ascii", 0, 4) === "RIFF"
        && buffer.toString("ascii", 8, 12) === "WEBP";

    return isJpeg || isPng || isWebp;
};

const upload = multer({
    storage: multer.diskStorage({}),
    limits: { fileSize: IMAGE_SIZE_LIMIT, files: 1 },
    fileFilter: (req, file, callback) => {
        if (!isAllowedImageMime(file.mimetype)) {
            const error = new Error("Only JPEG, PNG, and WebP images are supported");
            error.code = "UNSUPPORTED_IMAGE_TYPE";
            return callback(error);
        }
        callback(null, true);
    }
});

export default upload;