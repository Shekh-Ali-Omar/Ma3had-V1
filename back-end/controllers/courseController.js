const Course = require('../models/Course');
const Lesson = require('../models/Lesson');
const User = require('../models/User');

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
exports.getAllCourses = async (req, res) => {
  try {
    const { category, type, search, level } = req.query;
    const query = {};

    // If user is admin or teacher, show all courses (published and unpublished)
    // Otherwise, show only published courses
    if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'teacher')) {
      query.isPublished = true;
    }

    if (category) query.category = category;
    if (type) query.type = type;
    if (level) query.level = level;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const courses = await Course.find(query)
      .populate('teacher', 'fullName avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: courses.length,
      courses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب الدورات'
    });
  }
};

// @desc    Get single course
// @route   GET /api/courses/:id
// @access  Public
exports.getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('teacher', 'fullName avatar')
      .populate({
        path: 'lessons',
        options: { sort: { order: 1 } }
      });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'الدورة غير موجودة'
      });
    }

    res.json({
      success: true,
      course
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب الدورة'
    });
  }
};

// @desc    Create course
// @route   POST /api/courses
// @access  Private/Teacher/Admin
exports.createCourse = async (req, res) => {
  try {
    const { title, description, category, type, thumbnail, level, teacher } = req.body;

    // If admin provides teacher ID, use it; otherwise use current user
    let teacherId = req.user.id;
    let teacherName = req.user.fullName;

    if (req.user.role === 'admin' && teacher) {
      const teacherUser = await User.findById(teacher);
      if (teacherUser) {
        teacherId = teacher;
        teacherName = teacherUser.fullName;
      }
    }

    const course = await Course.create({
      title,
      description,
      category,
      type,
      thumbnail,
      level,
      teacher: teacherId,
      teacherName: teacherName,
      isPublished: true // Auto-publish courses by default
    });

    res.status(201).json({
      success: true,
      course
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في إنشاء الدورة'
    });
  }
};

// @desc    Update course
// @route   PUT /api/courses/:id
// @access  Private/Teacher/Admin
exports.updateCourse = async (req, res) => {
  try {
    let course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'الدورة غير موجودة'
      });
    }

    // Check if user is teacher or admin
    if (course.teacher.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'ليس لديك صلاحية لتعديل هذه الدورة'
      });
    }

    course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      course
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في تحديث الدورة'
    });
  }
};

// @desc    Delete course
// @route   DELETE /api/courses/:id
// @access  Private/Teacher/Admin
exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'الدورة غير موجودة'
      });
    }

    if (course.teacher.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'ليس لديك صلاحية لحذف هذه الدورة'
      });
    }

    // Delete all lessons
    await Lesson.deleteMany({ course: course._id });

    await course.deleteOne();

    res.json({
      success: true,
      message: 'تم حذف الدورة بنجاح'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في حذف الدورة'
    });
  }
};

// @desc    Enroll in course
// @route   POST /api/courses/:id/enroll
// @access  Private
exports.enrollInCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'الدورة غير موجودة'
      });
    }

    const user = await User.findById(req.user.id);

    // Check if already enrolled
    const alreadyEnrolled = user.enrolledCourses.some(
      ec => ec.course.toString() === course._id.toString()
    );

    if (alreadyEnrolled) {
      return res.status(400).json({
        success: false,
        message: 'أنت مسجل في هذه الدورة بالفعل'
      });
    }

    user.enrolledCourses.push({
      course: course._id,
      enrolledAt: Date.now()
    });

    course.enrolledCount += 1;
    await course.save();
    await user.save();

    res.json({
      success: true,
      message: 'تم التسجيل في الدورة بنجاح'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في التسجيل في الدورة'
    });
  }
};

// @desc    Get course playlist
// @route   GET /api/courses/:id/playlist
// @access  Private
exports.getCoursePlaylist = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate({
        path: 'lessons',
        options: { sort: { order: 1 } }
      });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'الدورة غير موجودة'
      });
    }

    // Check if user is enrolled
    const user = await User.findById(req.user.id);
    const isEnrolled = user.enrolledCourses.some(
      ec => ec.course.toString() === course._id.toString()
    );

    if (!isEnrolled && req.user.role !== 'admin' && req.user.role !== 'teacher') {
      return res.status(403).json({
        success: false,
        message: 'يجب التسجيل في الدورة أولاً'
      });
    }

    res.json({
      success: true,
      course,
      lessons: course.lessons
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب قائمة الدورة'
    });
  }
};

