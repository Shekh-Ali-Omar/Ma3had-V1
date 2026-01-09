const Lesson = require('../models/Lesson');
const Course = require('../models/Course');
const User = require('../models/User');

// @desc    Get all lessons
// @route   GET /api/lessons
// @access  Public
exports.getAllLessons = async (req, res) => {
  try {
    const { course, type } = req.query;
    const query = {};

    if (course) query.course = course;
    if (type) query.type = type;

    const lessons = await Lesson.find(query)
      .populate('course', 'title')
      .sort({ order: 1 });

    res.json({
      success: true,
      count: lessons.length,
      lessons
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب الدروس'
    });
  }
};

// @desc    Get single lesson
// @route   GET /api/lessons/:id
// @access  Private
exports.getLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id)
      .populate('course', 'title teacher')
      .populate('tests');

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'الدرس غير موجود'
      });
    }

    // Check enrollment
    const user = await User.findById(req.user.id);
    const course = await Course.findById(lesson.course._id);
    const isEnrolled = user.enrolledCourses.some(
      ec => ec.course.toString() === course._id.toString()
    );

    if (!lesson.isFree && !isEnrolled && req.user.role !== 'admin' && req.user.role !== 'teacher') {
      return res.status(403).json({
        success: false,
        message: 'يجب التسجيل في الدورة أولاً'
      });
    }

    // Increment views
    lesson.views += 1;
    await lesson.save();

    res.json({
      success: true,
      lesson
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب الدرس'
    });
  }
};

// @desc    Create lesson
// @route   POST /api/lessons
// @access  Private/Teacher/Admin
exports.createLesson = async (req, res) => {
  try {
    const { title, description, course, type, videoUrl, audioUrl, content, duration, order, thumbnail, isFree } = req.body;

    const courseDoc = await Course.findById(course);
    if (!courseDoc) {
      return res.status(404).json({
        success: false,
        message: 'الدورة غير موجودة'
      });
    }

    // Check if user is teacher or admin
    if (courseDoc.teacher.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'ليس لديك صلاحية لإضافة درس لهذه الدورة'
      });
    }

    const lesson = await Lesson.create({
      title,
      description,
      course,
      type,
      videoUrl,
      audioUrl,
      content,
      duration,
      order,
      thumbnail,
      isFree
    });

    // Add lesson to course
    courseDoc.lessons.push(lesson._id);
    await courseDoc.save();

    res.status(201).json({
      success: true,
      lesson
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في إنشاء الدرس'
    });
  }
};

// @desc    Update lesson
// @route   PUT /api/lessons/:id
// @access  Private/Teacher/Admin
exports.updateLesson = async (req, res) => {
  try {
    let lesson = await Lesson.findById(req.params.id).populate('course');

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'الدرس غير موجود'
      });
    }

    // Check permissions
    if (lesson.course.teacher.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'ليس لديك صلاحية لتعديل هذا الدرس'
      });
    }

    lesson = await Lesson.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      lesson
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في تحديث الدرس'
    });
  }
};

// @desc    Delete lesson
// @route   DELETE /api/lessons/:id
// @access  Private/Teacher/Admin
exports.deleteLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id).populate('course');

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'الدرس غير موجود'
      });
    }

    if (lesson.course.teacher.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'ليس لديك صلاحية لحذف هذا الدرس'
      });
    }

    // Remove from course
    const course = await Course.findById(lesson.course._id);
    course.lessons = course.lessons.filter(
      l => l.toString() !== lesson._id.toString()
    );
    await course.save();

    await lesson.deleteOne();

    res.json({
      success: true,
      message: 'تم حذف الدرس بنجاح'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في حذف الدرس'
    });
  }
};

// @desc    Mark lesson as completed
// @route   POST /api/lessons/:id/complete
// @access  Private
exports.completeLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'الدرس غير موجود'
      });
    }

    const user = await User.findById(req.user.id);
    const enrollment = user.enrolledCourses.find(
      ec => ec.course.toString() === lesson.course.toString()
    );

    if (!enrollment) {
      return res.status(403).json({
        success: false,
        message: 'يجب التسجيل في الدورة أولاً'
      });
    }

    // Check if already completed
    const alreadyCompleted = enrollment.completedLessons.some(
      cl => cl.toString() === lesson._id.toString()
    );

    if (!alreadyCompleted) {
      enrollment.completedLessons.push(lesson._id);
      
      // Update progress
      const course = await Course.findById(lesson.course).populate('lessons');
      const totalLessons = course.lessons.length;
      enrollment.progress = Math.round((enrollment.completedLessons.length / totalLessons) * 100);
      
      await user.save();
    }

    res.json({
      success: true,
      message: 'تم إكمال الدرس بنجاح'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في إكمال الدرس'
    });
  }
};

