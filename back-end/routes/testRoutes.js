const express = require('express');
const router = express.Router();
const {
  getTestsByLesson,
  getTest,
  createTest,
  updateTest,
  deleteTest,
  submitTest
} = require('../controllers/testController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.get('/lesson/:lessonId', protect, getTestsByLesson);
router.get('/:id', protect, getTest);
router.post('/:id/submit', protect, submitTest);

// Teacher/Admin routes
router.post('/', protect, authorize('teacher', 'admin'), createTest);
router.put('/:id', protect, authorize('teacher', 'admin'), updateTest);
router.delete('/:id', protect, authorize('teacher', 'admin'), deleteTest);

module.exports = router;

