const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'عنوان الدرس مطلوب'],
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  type: {
    type: String,
    enum: ['video', 'audio', 'text'],
    required: true
  },
  videoUrl: {
    type: String,
    default: ''
  },
  audioUrl: {
    type: String,
    default: ''
  },
  content: {
    type: String, // For text lessons
    default: ''
  },
  duration: {
    type: Number, // in minutes
    default: 0
  },
  order: {
    type: Number,
    required: true,
    default: 0
  },
  thumbnail: {
    type: String,
    default: ''
  },
  isFree: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  },
  tests: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Test'
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Lesson', lessonSchema);

