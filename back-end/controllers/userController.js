const User = require('../models/User');
const Course = require('../models/Course');
const Notification = require('../models/Notification');
const { computeProfileCompleted } = require('../utils/profileCompletion');
const streamifier = require('streamifier');
const { cloudinary, ensureCloudinaryConfigured } = require('../utils/cloudinary');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('enrolledCourses.course')
      .populate('enrolledCourses.completedLessons')
      .select('-password');

    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب الملف الشخصي'
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const {
      fullName,
      firstNameArabic,
      lastNameArabic,
      firstNameLatin,
      lastNameLatin,
      email,
      phone,
      phoneCountryCode,
      whatsapp,
      whatsappCountryCode,
      nationality,
      dateOfBirth,
      placeOfBirth,
      currentAddress,
      city,
      country,
      bio,
      avatar
    } = req.body;
    
    // Build update object
    const updateData = {};
    if (fullName !== undefined) updateData.fullName = fullName;
    if (firstNameArabic !== undefined) updateData.firstNameArabic = firstNameArabic;
    if (lastNameArabic !== undefined) updateData.lastNameArabic = lastNameArabic;
    if (firstNameLatin !== undefined) updateData.firstNameLatin = firstNameLatin;
    if (lastNameLatin !== undefined) updateData.lastNameLatin = lastNameLatin;
    if (email !== undefined) updateData.email = email;
    if (phone !== undefined) updateData.phone = phone;
    if (phoneCountryCode !== undefined) updateData.phoneCountryCode = phoneCountryCode;
    if (whatsapp !== undefined) updateData.whatsapp = whatsapp;
    if (whatsappCountryCode !== undefined) updateData.whatsappCountryCode = whatsappCountryCode;
    if (nationality !== undefined) updateData.nationality = nationality;
    if (dateOfBirth !== undefined) updateData.dateOfBirth = dateOfBirth;
    if (placeOfBirth !== undefined) updateData.placeOfBirth = placeOfBirth;
    if (currentAddress !== undefined) updateData.currentAddress = currentAddress;
    if (city !== undefined) updateData.city = city;
    if (country !== undefined) updateData.country = country;
    if (bio !== undefined) updateData.bio = bio;
    if (avatar !== undefined) updateData.avatar = avatar;

    // Compute profileCompleted based on new data merged with current user values
    const currentUser = await User.findById(req.user.id).select('-password');
    if (!currentUser) {
      return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
    }

    const merged = { ...currentUser.toObject(), ...updateData };
    updateData.profileCompleted = computeProfileCompleted(merged);
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في تحديث الملف الشخصي'
    });
  }
};

// @desc    Dismiss profile completion reminder
// @route   PUT /api/users/profile/reminder-dismiss
// @access  Private
exports.dismissProfileReminder = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
    }

    user.profileReminderDismissedAt = new Date();
    await user.save({ validateBeforeSave: false });

    res.json({
      success: true,
      profileReminderDismissedAt: user.profileReminderDismissedAt
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في تحديث تذكير إكمال الملف الشخصي'
    });
  }
};

// @desc    Upload profile avatar image to Cloudinary
// @route   POST /api/users/profile/avatar
// @access  Private
exports.uploadProfileAvatar = async (req, res) => {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ success: false, message: 'الرجاء اختيار صورة' });
    }

    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
    }

    let avatarUrl = '';

    // Try Cloudinary first
    try {
      ensureCloudinaryConfigured();
      
      const uploadResult = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: 'ma3had/avatars',
            resource_type: 'image',
            overwrite: true,
            public_id: `user_${user._id}`
          },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );

        streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
      });

      avatarUrl = uploadResult.secure_url || uploadResult.url || '';
    } catch (cloudinaryError) {
      // Fallback: Save as base64 data URL (temporary solution)
      console.warn('Cloudinary upload failed, using base64 fallback:', cloudinaryError.message);
      
      const base64String = req.file.buffer.toString('base64');
      const mimeType = req.file.mimetype || 'image/jpeg';
      avatarUrl = `data:${mimeType};base64,${base64String}`;
      
      console.log('Using base64 avatar (temporary). Please configure Cloudinary for production use.');
    }

    // Update user avatar
    user.avatar = avatarUrl;
    user.profileCompleted = computeProfileCompleted(user);
    await user.save({ validateBeforeSave: false });

    res.json({
      success: true,
      avatar: user.avatar,
      profileCompleted: user.profileCompleted,
      user,
      warning: avatarUrl.startsWith('data:') 
        ? 'تم حفظ الصورة مؤقتاً. يُرجى إعداد Cloudinary للاستخدام في الإنتاج.'
        : undefined
    });
  } catch (error) {
    console.error('Avatar upload error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في رفع صورة الملف الشخصي'
    });
  }
};

// @desc    Get all users (Admin only)
// @route   GET /api/users
// @access  Private/Admin
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    
    res.json({
      success: true,
      count: users.length,
      users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب المستخدمين'
    });
  }
};

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Private/Admin
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'المستخدم غير موجود'
      });
    }

    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب المستخدم'
    });
  }
};

// @desc    Update user role
// @route   PUT /api/users/:id/role
// @access  Private/Admin
exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'المستخدم غير موجود'
      });
    }

    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في تحديث الدور'
    });
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'المستخدم غير موجود'
      });
    }

    // Prevent deleting yourself
    if (user._id.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'لا يمكنك حذف حسابك الخاص'
      });
    }

    // Delete user
    await user.deleteOne();

    res.json({
      success: true,
      message: 'تم حذف المستخدم بنجاح'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في حذف المستخدم'
    });
  }
};

// @desc    Get user progress
// @route   GET /api/users/progress
// @access  Private
exports.getProgress = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate({
        path: 'enrolledCourses.course',
        populate: { path: 'lessons' }
      });

    const progress = user.enrolledCourses.map(enrollment => {
      const totalLessons = enrollment.course.lessons.length;
      const completedLessons = enrollment.completedLessons.length;
      const progressPercentage = totalLessons > 0 
        ? Math.round((completedLessons / totalLessons) * 100) 
        : 0;

      return {
        courseId: enrollment.course._id,
        courseTitle: enrollment.course.title,
        progress: progressPercentage,
        completedLessons,
        totalLessons,
        enrolledAt: enrollment.enrolledAt
      };
    });

    res.json({
      success: true,
      progress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب التقدم'
    });
  }
};

// @desc    Get user notifications
// @route   GET /api/users/notifications
// @access  Private
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .limit(50);

    const unreadCount = await Notification.countDocuments({
      user: req.user.id,
      isRead: false
    });

    res.json({
      success: true,
      notifications,
      unreadCount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب الإشعارات'
    });
  }
};

