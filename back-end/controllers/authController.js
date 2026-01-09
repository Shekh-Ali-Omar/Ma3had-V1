const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { validationResult } = require('express-validator');
const { computeProfileCompleted } = require('../utils/profileCompletion');

// Generate JWT Token
const generateToken = (id) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { fullName, email, password, role, phone } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'البريد الإلكتروني مستخدم بالفعل'
      });
    }

    // Create user
    const user = await User.create({
      fullName,
      email,
      password,
      role: role || 'guest',
      phone
    });

    // Compute and persist profileCompleted
    const profileCompleted = computeProfileCompleted(user);
    if (user.profileCompleted !== profileCompleted) {
      user.profileCompleted = profileCompleted;
      await user.save({ validateBeforeSave: false });
    }

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        phone: user.phone,
        country: user.country,
        phoneCountryCode: user.phoneCountryCode,
        whatsapp: user.whatsapp,
        whatsappCountryCode: user.whatsappCountryCode,
        avatar: user.avatar,
        profileCompleted: user.profileCompleted,
        profileReminderDismissedAt: user.profileReminderDismissedAt
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في إنشاء الحساب'
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { email, password } = req.body;

    // Check if user exists and get password
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'تم تعطيل حسابك'
      });
    }

    // Check password
    if (!user.password) {
      return res.status(401).json({
        success: false,
        message: 'خطأ في بيانات المستخدم'
      });
    }
    
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
      });
    }

    // Compute and persist profileCompleted on login
    const profileCompleted = computeProfileCompleted(user);
    if (user.profileCompleted !== profileCompleted) {
      user.profileCompleted = profileCompleted;
      await user.save({ validateBeforeSave: false });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        phone: user.phone,
        country: user.country,
        phoneCountryCode: user.phoneCountryCode,
        whatsapp: user.whatsapp,
        whatsappCountryCode: user.whatsappCountryCode,
        avatar: user.avatar,
        profileCompleted: user.profileCompleted,
        profileReminderDismissedAt: user.profileReminderDismissedAt
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في تسجيل الدخول'
    });
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('enrolledCourses.course');

    // Keep profileCompleted in sync
    const profileCompleted = computeProfileCompleted(user);
    if (user.profileCompleted !== profileCompleted) {
      user.profileCompleted = profileCompleted;
      await user.save({ validateBeforeSave: false });
    }
    
    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب البيانات'
    });
  }
};

// @desc    Forgot password
// @route   POST /api/auth/forgot-password
// @access  Public
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'البريد الإلكتروني غير موجود'
      });
    }

    // Generate reset token (simplified - in production use crypto)
    const resetToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '1h'
    });

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpire = Date.now() + 3600000; // 1 hour
    await user.save({ validateBeforeSave: false });

    // TODO: Send email with reset link
    // await sendEmail({
    //   email: user.email,
    //   subject: 'إعادة تعيين كلمة المرور',
    //   message: `رابط إعادة التعيين: ${resetToken}`
    // });

    res.json({
      success: true,
      message: 'تم إرسال رابط إعادة التعيين إلى بريدك الإلكتروني'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في إعادة تعيين كلمة المرور'
    });
  }
};

