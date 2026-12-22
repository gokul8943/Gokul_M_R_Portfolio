import { v2 as cloudinary } from 'cloudinary';
import { env } from './env';

if (!env.CLOUDINARY_CLOUD_NAME || !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) {
  console.warn(
    '⚠️  Cloudinary environment variables are not fully configured. Image uploads will fail.',
  );
}

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
  secure: true,
});

export { cloudinary };

// Allowed image mime types for upload validation
export const ALLOWED_IMAGE_MIMETYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
];

// Max file size: 5 MB
export const MAX_FILE_SIZE = 5 * 1024 * 1024;
