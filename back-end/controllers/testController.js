const Test = require('../models/Test');
const Lesson = require('../models/Lesson');
const Course = require('../models/Course');
const User = require('../models/User');

// @desc    Get tests by lesson
// @route   GET /api/tests/lesson/:lessonId
// @access  Private
exports.getTestsByLesson = async (req, res) => {
  try {
    const tests = await Test.find({ lesson: req.params.lessonId, isActive: true })
      .populate('lesson', 'title')
      .populate('course', 'title');

    res.json({
      success: true,
      count: tests.length,
      tests
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب الاختبارات'
    });
  }
};

// @desc    Get single test
// @route   GET /api/tests/:id
// @access  Private
exports.getTest = async (req, res) => {
  try {
    const test = await Test.findById(req.params.id)
      .populate('lesson', 'title')
      .populate('course', 'title');

    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'الاختبار غير موجود'
      });
    }

    res.json({
      success: true,
      test
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب الاختبار'
    });
  }
};

// @desc    Create test
// @route   POST /api/tests
// @access  Private/Teacher/Admin
exports.createTest = async (req, res) => {
  try {
    const { title, lesson, course, questions, passingScore, timeLimit } = req.body;

    const lessonDoc = await Lesson.findById(lesson);
    if (!lessonDoc) {
      return res.status(404).json({
        success: false,
        message: 'الدرس غير موجود'
      });
    }

    const courseDoc = await Course.findById(course);
    if (courseDoc.teacher.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'ليس لديك صلاحية لإضافة اختبار'
      });
    }

    const test = await Test.create({
      title,
      lesson,
      course,
      questions,
      passingScore,
      timeLimit
    });

    // Add test to lesson
    lessonDoc.tests.push(test._id);
    await lessonDoc.save();

    res.status(201).json({
      success: true,
      test
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في إنشاء الاختبار'
    });
  }
};

// @desc    Update test
// @route   PUT /api/tests/:id
// @access  Private/Teacher/Admin
exports.updateTest = async (req, res) => {
  try {
    let test = await Test.findById(req.params.id).populate('course');

    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'الاختبار غير موجود'
      });
    }

    if (test.course.teacher.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'ليس لديك صلاحية لتعديل هذا الاختبار'
      });
    }

    test = await Test.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      test
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في تحديث الاختبار'
    });
  }
};

// @desc    Delete test
// @route   DELETE /api/tests/:id
// @access  Private/Teacher/Admin
exports.deleteTest = async (req, res) => {
  try {
    const test = await Test.findById(req.params.id).populate('course');

    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'الاختبار غير موجود'
      });
    }

    if (test.course.teacher.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'ليس لديك صلاحية لحذف هذا الاختبار'
      });
    }

    // Remove from lesson
    const lesson = await Lesson.findById(test.lesson);
    if (lesson) {
      lesson.tests = lesson.tests.filter(
        t => t.toString() !== test._id.toString()
      );
      await lesson.save();
    }

    await test.deleteOne();

    res.json({
      success: true,
      message: 'تم حذف الاختبار بنجاح'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في حذف الاختبار'
    });
  }
};

// @desc    Submit test
// @route   POST /api/tests/:id/submit
// @access  Private
exports.submitTest = async (req, res) => {
  try {
    const { answers } = req.body; // { questionIndex: answer }
    const test = await Test.findById(req.params.id);

    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'الاختبار غير موجود'
      });
    }

    // Calculate score
    let score = 0;
    let correctAnswers = 0;

    test.questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        score += question.points;
        correctAnswers++;
      }
    });

    const percentage = (score / test.totalPoints) * 100;
    const passed = percentage >= test.passingScore;

    // Save to user's completed tests
    const user = await User.findById(req.user.id);
    const enrollment = user.enrolledCourses.find(
      ec => ec.course.toString() === test.course.toString()
    );

    if (enrollment) {
      enrollment.completedTests.push({
        test: test._id,
        score: percentage,
        completedAt: Date.now()
      });
      await user.save();
    }

    res.json({
      success: true,
      result: {
        score,
        totalPoints: test.totalPoints,
        percentage: Math.round(percentage),
        correctAnswers,
        totalQuestions: test.questions.length,
        passed
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في تقديم الاختبار'
    });
  }
};

