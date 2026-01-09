const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'الاسم الكامل مطلوب'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'البريد الإلكتروني مطلوب'],
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'كلمة المرور مطلوبة'],
    minlength: [6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'],
    select: false
  },
  role: {
    type: String,
    enum: ['admin', 'teacher', 'student', 'guest'],
    default: 'guest'
  },
  // Personal Information (Arabic)
  firstNameArabic: {
    type: String,
    trim: true
  },
  lastNameArabic: {
    type: String,
    trim: true
  },
  // Personal Information (Latin/English)
  firstNameLatin: {
    type: String,
    trim: true
  },
  lastNameLatin: {
    type: String,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
  phoneCountryCode: {
    type: String,
    trim: true,
    default: '+213'
  },
  whatsapp: {
    type: String,
    trim: true
  },
  whatsappCountryCode: {
    type: String,
    trim: true,
    default: '+213'
  },
  nationality: {
    type: String,
    trim: true
  },
  dateOfBirth: {
    type: Date
  },
  placeOfBirth: {
    type: String,
    trim: true
  },
  currentAddress: {
    type: String,
    trim: true
  },
  city: {
    type: String,
    trim: true
  },
  country: {
    type: String,
    trim: true,
    default: 'الجزائر'
  },
  profileCompleted: {
    type: Boolean,
    default: false
  },
  profileReminderDismissedAt: {
    type: Date,
    default: null
  },
  bio: {
    type: String,
    trim: true
  },
  avatar: {
    type: String,
    default: ''
  },
  enrolledCourses: [{
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course'
    },
    enrolledAt: {
      type: Date,
      default: Date.now
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    completedLessons: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lesson'
    }],
    completedTests: [{
      test: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Test'
      },
      score: Number,
      completedAt: Date
    }]
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  resetPasswordToken: String,
  resetPasswordExpire: Date
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);

