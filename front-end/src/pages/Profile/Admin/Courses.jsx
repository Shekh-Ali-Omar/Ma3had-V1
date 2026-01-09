import { useState, useEffect } from 'react';
import { FiBook, FiEdit, FiTrash2, FiSearch, FiPlus, FiUsers, FiVideo } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../../components/DashboardLayout';
import Modal from '../../../components/Modal';
import api from '../../../services/api';

const AdminCourses = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    level: '',
    thumbnail: '',
    teacher: ''
  });
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    fetchCourses();
    fetchTeachers();
  }, []);

  useEffect(() => {
    filterCourses();
  }, [searchTerm, courses]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await api.get('/courses');
      setCourses(response.data.courses || []);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTeachers = async () => {
    try {
      const response = await api.get('/users?role=teacher');
      setTeachers(response.data.users || []);
    } catch (error) {
      console.error('Error fetching teachers:', error);
    }
  };

  const filterCourses = () => {
    let filtered = courses;
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredCourses(filtered);
  };

  const handleAdd = () => {
    setFormData({ title: '', description: '', category: '', level: '', thumbnail: '', teacher: '' });
    setShowAddModal(true);
  };

  const handleEdit = (course) => {
    setSelectedCourse(course);
    setFormData({
      title: course.title,
      description: course.description,
      category: course.category,
      level: course.level,
      thumbnail: course.thumbnail || '',
      teacher: course.teacher?._id || ''
    });
    setShowEditModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (showAddModal) {
        await api.post('/courses', formData);
        alert('تم إضافة الدورة بنجاح');
      } else {
        await api.put(`/courses/${selectedCourse._id}`, formData);
        alert('تم تحديث الدورة بنجاح');
      }
      await fetchCourses();
      setShowAddModal(false);
      setShowEditModal(false);
      setSelectedCourse(null);
      setFormData({ title: '', description: '', category: '', level: '', thumbnail: '', teacher: '' });
    } catch (error) {
      console.error('Error saving course:', error);
      const errorMessage = error.response?.data?.message || 'حدث خطأ أثناء حفظ الدورة';
      alert(errorMessage);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/courses/${selectedCourse._id}`);
      alert('تم حذف الدورة بنجاح');
      await fetchCourses();
      setShowDeleteModal(false);
      setSelectedCourse(null);
    } catch (error) {
      console.error('Error deleting course:', error);
      const errorMessage = error.response?.data?.message || 'حدث خطأ أثناء حذف الدورة';
      alert(errorMessage);
    }
  };

  return (
    <DashboardLayout userRole="admin" user={user}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">إدارة الدورات</h1>
            <p className="text-gray-600">إدارة جميع الدورات في النظام</p>
          </div>
          <button onClick={handleAdd} className="btn-primary flex items-center gap-2 w-full md:w-auto justify-center">
            <FiPlus className="w-5 h-5" />
            <span>إضافة دورة جديدة</span>
          </button>
        </div>

        {/* Search */}
        <div className="card p-6">
          <div className="relative">
            <FiSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="ابحث عن دورة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-12 pl-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
        </div>

        {/* Courses Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="text-center py-20">
            <FiBook className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">لا توجد دورات</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <div key={course._id} className="card p-6 hover:shadow-xl transition-shadow">
                {course.thumbnail && (
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-48 object-cover rounded-xl mb-4"
                  />
                )}
                <h3 className="font-heading text-xl font-bold mb-2">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <FiUsers className="w-4 h-4" />
                    <span>{course.enrolledCount || 0} طالب</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FiVideo className="w-4 h-4" />
                    <span>{course.lessons?.length || 0} درس</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(course)}
                    className="flex-1 btn-outline text-sm py-2"
                  >
                    <FiEdit className="w-4 h-4 inline ml-1" />
                    تعديل
                  </button>
                  <button
                    onClick={() => { setSelectedCourse(course); setShowDeleteModal(true); }}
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

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showAddModal || showEditModal}
        onClose={() => {
          setShowAddModal(false);
          setShowEditModal(false);
          setSelectedCourse(null);
        }}
        title={showAddModal ? 'إضافة دورة جديدة' : 'تعديل الدورة'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">عنوان الدورة</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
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
          <div className="grid grid-cols-2 gap-4">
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
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">المستوى</label>
              <select
                required
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="">اختر المستوى</option>
                <option value="مبتدئ">مبتدئ</option>
                <option value="متوسط">متوسط</option>
                <option value="متقدم">متقدم</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">المعلم</label>
            <select
              required
              value={formData.teacher}
              onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            >
              <option value="">اختر المعلم</option>
              {teachers.map((teacher) => (
                <option key={teacher._id} value={teacher._id}>
                  {teacher.fullName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">رابط الصورة</label>
            <input
              type="url"
              value={formData.thumbnail}
              onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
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
                setSelectedCourse(null);
              }}
              className="flex-1 btn-outline"
            >
              إلغاء
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => { setShowDeleteModal(false); setSelectedCourse(null); }}
        title="حذف الدورة"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            هل أنت متأكد من حذف الدورة <span className="font-bold">{selectedCourse?.title}</span>؟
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
              onClick={() => { setShowDeleteModal(false); setSelectedCourse(null); }}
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

export default AdminCourses;

