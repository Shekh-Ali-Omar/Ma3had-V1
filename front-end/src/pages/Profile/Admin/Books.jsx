import { useState, useEffect } from 'react';
import { FiBook, FiEdit, FiTrash2, FiSearch, FiPlus, FiDownload } from 'react-icons/fi';
import DashboardLayout from '../../../components/DashboardLayout';
import Modal from '../../../components/Modal';
import api from '../../../services/api';

const AdminBooks = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    description: '',
    coverImage: '',
    pdfUrl: '',
    isbn: ''
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  useEffect(() => {
    filterBooks();
  }, [searchTerm, books]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await api.get('/books');
      setBooks(response.data.books || []);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterBooks = () => {
    let filtered = books;
    if (searchTerm) {
      filtered = filtered.filter(book =>
        book.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredBooks(filtered);
  };

  const handleAdd = () => {
    setFormData({ title: '', author: '', category: '', description: '', coverImage: '', pdfUrl: '', isbn: '' });
    setShowAddModal(true);
  };

  const handleEdit = (book) => {
    setSelectedBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      category: book.category,
      description: book.description,
      coverImage: book.coverImage || '',
      pdfUrl: book.pdfUrl || '',
      isbn: book.isbn || ''
    });
    setShowEditModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (showAddModal) {
        await api.post('/books', formData);
        alert('تم إضافة الكتاب بنجاح');
      } else {
        await api.put(`/books/${selectedBook._id}`, formData);
        alert('تم تحديث الكتاب بنجاح');
      }
      await fetchBooks();
      setShowAddModal(false);
      setShowEditModal(false);
      setSelectedBook(null);
      setFormData({ title: '', author: '', category: '', description: '', coverImage: '', pdfUrl: '', isbn: '' });
    } catch (error) {
      console.error('Error saving book:', error);
      const errorMessage = error.response?.data?.message || 'حدث خطأ أثناء حفظ الكتاب';
      alert(errorMessage);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/books/${selectedBook._id}`);
      alert('تم حذف الكتاب بنجاح');
      await fetchBooks();
      setShowDeleteModal(false);
      setSelectedBook(null);
    } catch (error) {
      console.error('Error deleting book:', error);
      const errorMessage = error.response?.data?.message || 'حدث خطأ أثناء حذف الكتاب';
      alert(errorMessage);
    }
  };

  return (
    <DashboardLayout userRole="admin" user={user}>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">إدارة الكتب</h1>
            <p className="text-gray-600">إدارة جميع الكتب في المكتبة الرقمية</p>
          </div>
          <button onClick={handleAdd} className="btn-primary flex items-center gap-2 w-full md:w-auto justify-center">
            <FiPlus className="w-5 h-5" />
            <span>إضافة كتاب جديد</span>
          </button>
        </div>

        <div className="card p-6">
          <div className="relative">
            <FiSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="ابحث عن كتاب..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-12 pl-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : filteredBooks.length === 0 ? (
          <div className="text-center py-20">
            <FiBook className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">لا توجد كتب</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.map((book) => (
              <div key={book._id} className="card p-6 hover:shadow-xl transition-shadow">
                {book.coverImage && (
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-64 object-cover rounded-xl mb-4"
                  />
                )}
                <h3 className="font-heading text-xl font-bold mb-2">{book.title}</h3>
                <p className="text-gray-600 text-sm mb-2">المؤلف: {book.author}</p>
                <p className="text-gray-500 text-xs mb-4 line-clamp-2">{book.description}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(book)}
                    className="flex-1 btn-outline text-sm py-2"
                  >
                    <FiEdit className="w-4 h-4 inline ml-1" />
                    تعديل
                  </button>
                  <button
                    onClick={() => { setSelectedBook(book); setShowDeleteModal(true); }}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-colors text-sm"
                  >
                    <FiTrash2 className="w-4 h-4 inline ml-1" />
                    حذف
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={showAddModal || showEditModal}
        onClose={() => {
          setShowAddModal(false);
          setShowEditModal(false);
          setSelectedBook(null);
        }}
        title={showAddModal ? 'إضافة كتاب جديد' : 'تعديل الكتاب'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">عنوان الكتاب</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">المؤلف</label>
              <input
                type="text"
                required
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">الفئة</label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="">اختر الفئة</option>
                <option value="تفسير">تفسير</option>
                <option value="حديث">حديث</option>
                <option value="فقه">فقه</option>
                <option value="عقيدة">عقيدة</option>
                <option value="سيرة">سيرة</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">الوصف</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="4"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">رابط صورة الغلاف</label>
            <input
              type="url"
              value={formData.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">رابط ملف PDF</label>
            <input
              type="url"
              required
              value={formData.pdfUrl}
              onChange={(e) => setFormData({ ...formData, pdfUrl: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">رقم ISBN (اختياري)</label>
            <input
              type="text"
              value={formData.isbn}
              onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button type="submit" className="flex-1 btn-primary">
              حفظ
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAddModal(false);
                setShowEditModal(false);
                setSelectedBook(null);
              }}
              className="flex-1 btn-outline"
            >
              إلغاء
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => { setShowDeleteModal(false); setSelectedBook(null); }}
        title="حذف الكتاب"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            هل أنت متأكد من حذف الكتاب <span className="font-bold">{selectedBook?.title}</span>؟
            <br />
            <span className="text-sm text-red-600">لا يمكن التراجع عن هذا الإجراء.</span>
          </p>
          <div className="flex gap-3 pt-4">
            <button
              onClick={handleDelete}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-bold transition-colors"
            >
              حذف
            </button>
            <button
              onClick={() => { setShowDeleteModal(false); setSelectedBook(null); }}
              className="flex-1 btn-outline"
            >
              إلغاء
            </button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default AdminBooks;

