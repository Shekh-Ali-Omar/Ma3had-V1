const cloudinary = require('cloudinary').v2;

let configured = false;

function ensureCloudinaryConfigured() {
  if (configured) return;

  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;

  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    const missing = [];
    if (!CLOUDINARY_CLOUD_NAME) missing.push('CLOUDINARY_CLOUD_NAME');
    if (!CLOUDINARY_API_KEY) missing.push('CLOUDINARY_API_KEY');
    if (!CLOUDINARY_API_SECRET) missing.push('CLOUDINARY_API_SECRET');
    
    throw new Error(
      `Cloudinary env vars are missing: ${missing.join(', ')}. ` +
      `Please add them to back-end/.env file. ` +
      `See CLOUDINARY_SETUP_INSTRUCTIONS.md for details. ` +
      `Note: A base64 fallback will be used temporarily.`
    );
  }

  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET
  });

  configured = true;
}

module.exports = { cloudinary, ensureCloudinaryConfigured };


