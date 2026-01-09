const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  dismissProfileReminder,
  uploadProfileAvatar,
  getAllUsers,
  getUserById,
  updateUserRole,
  deleteUser,
  getProgress,
  getNotifications
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const multer = require('multer');

// Multer in-memory upload (avatar upload)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) return cb(null, true);
    cb(new Error('Only image files are allowed'));
  }
});

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.put('/profile/reminder-dismiss', protect, dismissProfileReminder);
router.post('/profile/avatar', protect, upload.single('avatar'), uploadProfileAvatar);
router.get('/progress', protect, getProgress);
router.get('/notifications', protect, getNotifications);

// Admin routes
router.get('/', protect, authorize('admin'), getAllUsers);
router.get('/:id', protect, authorize('admin'), getUserById);
router.put('/:id/role', protect, authorize('admin'), updateUserRole);
router.delete('/:id', protect, authorize('admin'), deleteUser);

module.exports = router;

