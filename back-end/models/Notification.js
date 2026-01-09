const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'عنوان الإشعار مطلوب']
  },
  message: {
    type: String,
    required: [true, 'محتوى الإشعار مطلوب']
  },
  type: {
    type: String,
    enum: ['info', 'success', 'warning', 'error', 'course', 'test', 'general'],
    default: 'info'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  link: {
    type: String,
    default: ''
  },
  isRead: {
    type: Boolean,
    default: false
  },
  readAt: {
    type: Date
  },
  // For bulk notifications
  sentBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  targetType: {
    type: String,
    enum: ['all', 'role', 'user'],
    default: 'user'
  },
  targetRole: {
    type: String,
    enum: ['admin', 'teacher', 'student', 'guest']
  },
  targetUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  // Track who viewed the notification
  viewedBy: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    viewedAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Notification', notificationSchema);

