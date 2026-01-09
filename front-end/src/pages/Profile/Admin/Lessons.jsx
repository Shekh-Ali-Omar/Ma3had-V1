import { useState, useEffect } from 'react';
import { FiVideo, FiEdit, FiTrash2, FiSearch, FiPlus, FiBook } from 'react-icons/fi';
import DashboardLayout from '../../../components/DashboardLayout';
import Modal from '../../../components/Modal';
import api from '../../../services/api';

const AdminLessons = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [lessons, setLessons] = useState([]);
  const [filteredLessons, setFilteredLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'video',
    videoUrl: '',
    audioUrl: '',
    content: '',
    course: '',
    duration: 0
  });
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchLessons();
    fetchCourses();
  }, []);

  useEffect(() => {
    filterLessons();
  }, [searchTerm, lessons]);

  const fetchLessons = async () => {
    try {
      setLoading(true);
      const response = await api.get('/lessons');
      setLessons(response.data.lessons || []);
    } catch (error) {
      console.error('Error fetching lessons:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await api.get('/courses');
      setCourses(response.data.courses || []);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const filterLessons = () => {
    let filtered = lessons;
    if (searchTerm) {
      filtered = filtered.filter(lesson =>
        lesson.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lesson.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredLessons(filtered);
  };

  const handleAdd = () => {
    setFormData({ title: '', description: '', type: 'video', videoUrl: '', audioUrl: '', content: '', course: '', duration: 0 });
    setShowAddModal(true);
  };

  const handleEdit = (lesson) => {
    setSelectedLesson(lesson);
    setFormData({
      title: lesson.title,
      description: lesson.description,
      type: lesson.type,
      videoUrl: lesson.videoUrl || '',
      audioUrl: lesson.audioUrl || '',
      content: lesson.content || '',
      course: lesson.course?._id || '',
      duration: lesson.duration || 0
    });
    setShowEditModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (showAddModal) {
        await api.post('/lessons', formData);
        alert('تم إضافة الدرس بنجاح');
      } else {
        await api.put(`/lessons/${selectedLesson._id}`, formData);
        alert('تم تحديث الدرس بنجاح');
      }
      await fetchLessons();
      setShowAddModal(false);
      setShowEditModal(false);
      setSelectedLesson(null);
      setFormData({ title: '', description: '', type: 'video', videoUrl: '', audioUrl: '', content: '', course: '', duration: 0 });
    } catch (error) {
      console.error('Error saving lesson:', error);
      const errorMessage = error.response?.data?.message || 'حدث خطأ أثناء حفظ الدرس';
      alert(errorMessage);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/lessons/${selectedLesson._id}`);
      alert('تم حذف الدرس بنجاح');
      await fetchLessons();
      setShowDeleteModal(false);
      setSelectedLesson(null);
    } catch (error) {
      console.error('Error deleting lesson:', error);
      const errorMessage = error.response?.data?.message || 'حدث خطأ أثناء حذف الدرس';
      alert(errorMessage);
    }
  };

  const getTypeBadge = (type) => {
    const types = {
      video: { label: 'فيديو', color: 'bg-red-100 text-red-800' },
      audio: { label: 'صوتي', color: 'bg-blue-100 text-blue-800' },
      text: { label: 'نصي', color: 'bg-green-100 text-green-800' }
    };
    const typeInfo = types[type] || types.video;
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${typeInfo.color}`}>
        {typeInfo.label}
      </span>
    );
  };

  return (
    <DashboardLayout userRole="admin" user={user}>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">إدارة الدروس</h1>
            <p className="text-gray-600">إدارة جميع الدروس في النظام</p>
          </div>
          <button onClick={handleAdd} className="btn-primary flex items-center gap-2 w-full md:w-auto justify-center">
            <FiPlus className="w-5 h-5" />
            <span>إضافة درس جديد</span>
          </button>
        </div>

        <div className="card p-6">
          <div className="relative">
            <FiSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="ابحث عن درس..."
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
        ) : filteredLessons.length === 0 ? (
          <div className="text-center py-20">
            <FiVideo className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">لا توجد دروس</p>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-primary to-primary-light text-white">
                  <tr>
                    <th className="px-6 py-4 text-right font-bold">العنوان</th>
                    <th className="px-6 py-4 text-right font-bold">الدورة</th>
                    <th className="px-6 py-4 text-right font-bold">النوع</th>
                    <th className="px-6 py-4 text-right font-bold">المدة</th>
                    <th className="px-6 py-4 text-center font-bold">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredLessons.map((lesson) => (
                    <tr key={lesson._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-gray-900">{lesson.title}</p>
                          <p className="text-sm text-gray-500 line-clamp-1">{lesson.description}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{lesson.course?.title || '-'}</td>
                      <td className="px-6 py-4">{getTypeBadge(lesson.type)}</td>
                      <td className="px-6 py-4 text-gray-600">{lesson.duration || 0} دقيقة</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleEdit(lesson)}
                            className="p-2 text-primary hover:bg-primary hover:text-white rounded-lg transition-colors"
                          >
                            <FiEdit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => { setSelectedLesson(lesson); setShowDeleteModal(true); }}
                            className="p-2 text-red-600 hover:bg-red-600 hover:text-white rounded-lg transition-colors"
                          >
                            <FiTrash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <Modal
        isOpen={showAddModal || showEditModal}
        onClose={() => {
          setShowAddModal(false);
          setShowEditModal(false);
          setSelectedLesson(null);
        }}
        title={showAddModal ? 'إضافة درس جديد' : 'تعديل الدرس'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">عنوان الدرس</label>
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
              rows="3"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">الدورة</label>
              <select
                required
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="">اختر الدورة</option>
                {courses.map((course) => (
                  <option key={course._id} value={course._id}>
                    {course.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">النوع</label>
              <select
                required
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="video">فيديو</option>
                <option value="audio">صوتي</option>
                <option value="text">نصي</option>
              </select>
            </div>
          </div>
          {formData.type === 'video' && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">رابط الفيديو</label>
              <input
                type="url"
                value={formData.videoUrl}
                onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
          )}
          {formData.type === 'audio' && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">رابط الصوت</label>
              <input
                type="url"
                value={formData.audioUrl}
                onChange={(e) => setFormData({ ...formData, audioUrl: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
          )}
          {formData.type === 'text' && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">المحتوى</label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows="6"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">المدة (بالدقائق)</label>
            <input
              type="number"
              min="0"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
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
                setSelectedLesson(null);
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
        onClose={() => { setShowDeleteModal(false); setSelectedLesson(null); }}
        title="حذف الدرس"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            هل أنت متأكد من حذف الدرس <span className="font-bold">{selectedLesson?.title}</span>؟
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
              onClick={() => { setShowDeleteModal(false); setSelectedLesson(null); }}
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

export default AdminLessons;

