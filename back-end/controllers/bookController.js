const Book = require('../models/Book');

// @desc    Get all books
// @route   GET /api/books
// @access  Public
exports.getAllBooks = async (req, res) => {
  try {
    const { category, search } = req.query;
    const query = {};

    // If user is admin or teacher, show all books (published and unpublished)
    // Otherwise, show only published books
    if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'teacher')) {
      query.isPublished = true;
    }

    if (category) query.category = category;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const books = await Book.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: books.length,
      books
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب الكتب'
    });
  }
};

// @desc    Get single book
// @route   GET /api/books/:id
// @access  Public
exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'الكتاب غير موجود'
      });
    }

    res.json({
      success: true,
      book
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب الكتاب'
    });
  }
};

// @desc    Create book
// @route   POST /api/books
// @access  Private/Admin
exports.createBook = async (req, res) => {
  try {
    const bookData = {
      ...req.body,
      isPublished: req.body.isPublished !== undefined ? req.body.isPublished : true // Auto-publish by default
    };
    const book = await Book.create(bookData);

    res.status(201).json({
      success: true,
      book
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في إنشاء الكتاب'
    });
  }
};

// @desc    Update book
// @route   PUT /api/books/:id
// @access  Private/Admin
exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'الكتاب غير موجود'
      });
    }

    res.json({
      success: true,
      book
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في تحديث الكتاب'
    });
  }
};

// @desc    Delete book
// @route   DELETE /api/books/:id
// @access  Private/Admin
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'الكتاب غير موجود'
      });
    }

    await book.deleteOne();

    res.json({
      success: true,
      message: 'تم حذف الكتاب بنجاح'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في حذف الكتاب'
    });
  }
};

// @desc    Download book (increment download count)
// @route   POST /api/books/:id/download
// @access  Public
exports.downloadBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'الكتاب غير موجود'
      });
    }

    book.downloadCount += 1;
    await book.save();

    res.json({
      success: true,
      downloadUrl: book.pdfUrl
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في تحميل الكتاب'
    });
  }
};

