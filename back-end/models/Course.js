const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'عنوان الدورة مطلوب'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'وصف الدورة مطلوب']
  },
  category: {
    type: String,
    required: true,
    enum: ['تفسير', 'حديث', 'فقه', 'عقيدة', 'سيرة', 'أخرى']
  },
  type: {
    type: String,
    required: true,
    enum: ['video', 'audio', 'text'],
    default: 'video'
  },
  thumbnail: {
    type: String,
    default: ''
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  teacherName: {
    type: String,
    required: true
  },
  lessons: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson'
  }],
  duration: {
    type: Number, // in minutes
    default: 0
  },
  level: {
    type: String,
    enum: ['مبتدئ', 'متوسط', 'متقدم'],
    default: 'مبتدئ'
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  enrolledCount: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewsCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Course', courseSchema);

