const express = require('express');
const router = express.Router();
const {
  createNotification,
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  getSentNotifications,
  getNotificationViews
} = require('../controllers/notificationController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.get('/', protect, getNotifications);
router.get('/read-all', protect, markAllAsRead);
router.get('/sent', protect, authorize('admin', 'teacher'), getSentNotifications);
router.get('/:id/views', protect, authorize('admin', 'teacher'), getNotificationViews);
router.put('/:id/read', protect, markAsRead);
router.delete('/:id', protect, deleteNotification);

// Admin/Teacher routes
router.post('/', protect, authorize('admin', 'teacher'), createNotification);

module.exports = router;

