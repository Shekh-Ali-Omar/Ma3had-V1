# Cloudinary Setup (Profile Image Upload)

## Required environment variables (back-end)

Add these to `back-end/.env`:

- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

Example:

```
CLOUDINARY_CLOUD_NAME=xxxxx
CLOUDINARY_API_KEY=xxxxx
CLOUDINARY_API_SECRET=xxxxx
```

## Notes

- The backend endpoint `POST /api/users/profile/avatar` uploads an image file field named `avatar`.
- The returned URL is stored in the user document field `avatar`.


