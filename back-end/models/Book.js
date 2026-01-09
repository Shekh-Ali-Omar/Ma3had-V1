const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'عنوان الكتاب مطلوب'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'اسم المؤلف مطلوب'],
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  category: {
    type: String,
    required: true,
    enum: ['تفسير', 'حديث', 'فقه', 'عقيدة', 'سيرة', 'أدب', 'تاريخ', 'أخرى']
  },
  coverImage: {
    type: String,
    default: ''
  },
  pdfUrl: {
    type: String,
    required: [true, 'رابط الكتاب مطلوب']
  },
  pages: {
    type: Number,
    default: 0
  },
  language: {
    type: String,
    default: 'ar'
  },
  downloadCount: {
    type: Number,
    default: 0
  },
  isPublished: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Book', bookSchema);

