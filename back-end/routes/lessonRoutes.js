const express = require('express');
const router = express.Router();
const {
  getAllLessons,
  getLesson,
  createLesson,
  updateLesson,
  deleteLesson,
  completeLesson
} = require('../controllers/lessonController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.get('/', getAllLessons);
router.get('/:id', protect, getLesson);
router.post('/:id/complete', protect, completeLesson);

// Teacher/Admin routes
router.post('/', protect, authorize('teacher', 'admin'), createLesson);
router.put('/:id', protect, authorize('teacher', 'admin'), updateLesson);
router.delete('/:id', protect, authorize('teacher', 'admin'), deleteLesson);

module.exports = router;

