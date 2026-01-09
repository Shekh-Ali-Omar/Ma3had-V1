import { useState, useEffect } from 'react';
import { FiCheckCircle, FiEdit, FiTrash2, FiSearch, FiPlus, FiBook } from 'react-icons/fi';
import DashboardLayout from '../../../components/DashboardLayout';
import Modal from '../../../components/Modal';
import api from '../../../services/api';

const AdminTests = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [tests, setTests] = useState([]);
  const [filteredTests, setFilteredTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    lesson: '',
    questions: [{ question: '', options: ['', '', '', ''], correctAnswer: 0 }],
    passingScore: 60,
    duration: 30
  });
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    fetchTests();
    fetchLessons();
  }, []);

  useEffect(() => {
    filterTests();
  }, [searchTerm, tests]);

  const fetchTests = async () => {
    try {
      setLoading(true);
      // Note: You may need to create a getAllTests endpoint
      const response = await api.get('/lessons');
      const allLessons = response.data.lessons || [];
      const allTests = [];
      for (const lesson of allLessons) {
        try {
          const testRes = await api.get(`/tests/lesson/${lesson._id}`);
          if (testRes.data.tests) {
            allTests.push(...testRes.data.tests);
          }
        } catch (e) {
          // Lesson has no tests
        }
      }
      setTests(allTests);
    } catch (error) {
      console.error('Error fetching tests:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLessons = async () => {
    try {
      const response = await api.get('/lessons');
      setLessons(response.data.lessons || []);
    } catch (error) {
      console.error('Error fetching lessons:', error);
    }
  };

  const filterTests = () => {
    let filtered = tests;
    if (searchTerm) {
      filtered = filtered.filter(test =>
        test.title?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredTests(filtered);
  };

  const handleAdd = () => {
    setFormData({
      title: '',
      description: '',
      lesson: '',
      questions: [{ question: '', options: ['', '', '', ''], correctAnswer: 0 }],
      passingScore: 60,
      duration: 30
    });
    setShowAddModal(true);
  };

  const handleEdit = (test) => {
    setSelectedTest(test);
    setFormData({
      title: test.title,
      description: test.description || '',
      lesson: test.lesson?._id || '',
      questions: test.questions || [{ question: '', options: ['', '', '', ''], correctAnswer: 0 }],
      passingScore: test.passingScore || 60,
      duration: test.duration || 30
    });
    setShowEditModal(true);
  };

  const addQuestion = () => {
    setFormData({
      ...formData,
      questions: [...formData.questions, { question: '', options: ['', '', '', ''], correctAnswer: 0 }]
    });
  };

  const updateQuestion = (index, field, value) => {
    const newQuestions = [...formData.questions];
    newQuestions[index][field] = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const updateOption = (qIndex, oIndex, value) => {
    const newQuestions = [...formData.questions];
    newQuestions[qIndex].options[oIndex] = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const removeQuestion = (index) => {
    setFormData({
      ...formData,
      questions: formData.questions.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (showAddModal) {
        await api.post('/tests', formData);
        alert('تم إضافة الاختبار بنجاح');
      } else {
        await api.put(`/tests/${selectedTest._id}`, formData);
        alert('تم تحديث الاختبار بنجاح');
      }
      await fetchTests();
      setShowAddModal(false);
      setShowEditModal(false);
      setSelectedTest(null);
      setFormData({
        title: '',
        description: '',
        lesson: '',
        questions: [{ question: '', options: ['', '', '', ''], correctAnswer: 0 }],
        passingScore: 60,
        duration: 30
      });
    } catch (error) {
      console.error('Error saving test:', error);
      const errorMessage = error.response?.data?.message || 'حدث خطأ أثناء حفظ الاختبار';
      alert(errorMessage);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/tests/${selectedTest._id}`);
      alert('تم حذف الاختبار بنجاح');
      await fetchTests();
      setShowDeleteModal(false);
      setSelectedTest(null);
    } catch (error) {
      console.error('Error deleting test:', error);
      const errorMessage = error.response?.data?.message || 'حدث خطأ أثناء حذف الاختبار';
      alert(errorMessage);
    }
  };

  return (
    <DashboardLayout userRole="admin" user={user}>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">إدارة الاختبارات</h1>
            <p className="text-gray-600">إدارة جميع الاختبارات في النظام</p>
          </div>
          <button onClick={handleAdd} className="btn-primary flex items-center gap-2 w-full md:w-auto justify-center">
            <FiPlus className="w-5 h-5" />
            <span>إضافة اختبار جديد</span>
          </button>
        </div>

        <div className="card p-6">
          <div className="relative">
            <FiSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="ابحث عن اختبار..."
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
        ) : filteredTests.length === 0 ? (
          <div className="text-center py-20">
            <FiCheckCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">لا توجد اختبارات</p>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-primary to-primary-light text-white">
                  <tr>
                    <th className="px-6 py-4 text-right font-bold">العنوان</th>
                    <th className="px-6 py-4 text-right font-bold">الدرس</th>
                    <th className="px-6 py-4 text-right font-bold">عدد الأسئلة</th>
                    <th className="px-6 py-4 text-right font-bold">درجة النجاح</th>
                    <th className="px-6 py-4 text-center font-bold">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredTests.map((test) => (
                    <tr key={test._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900">{test.title}</p>
                        {test.description && (
                          <p className="text-sm text-gray-500 line-clamp-1">{test.description}</p>
                        )}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{test.lesson?.title || '-'}</td>
                      <td className="px-6 py-4 text-gray-600">{test.questions?.length || 0}</td>
                      <td className="px-6 py-4 text-gray-600">{test.passingScore || 60}%</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleEdit(test)}
                            className="p-2 text-primary hover:bg-primary hover:text-white rounded-lg transition-colors"
                          >
                            <FiEdit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => { setSelectedTest(test); setShowDeleteModal(true); }}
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
          setSelectedTest(null);
        }}
        title={showAddModal ? 'إضافة اختبار جديد' : 'تعديل الاختبار'}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[80vh] overflow-y-auto">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">عنوان الاختبار</label>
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
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="2"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">الدرس</label>
              <select
                required
                value={formData.lesson}
                onChange={(e) => setFormData({ ...formData, lesson: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="">اختر الدرس</option>
                {lessons.map((lesson) => (
                  <option key={lesson._id} value={lesson._id}>
                    {lesson.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">درجة النجاح (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.passingScore}
                  onChange={(e) => setFormData({ ...formData, passingScore: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">المدة (دقيقة)</label>
                <input
                  type="number"
                  min="1"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">الأسئلة</h3>
              <button
                type="button"
                onClick={addQuestion}
                className="btn-primary text-sm py-2"
              >
                <FiPlus className="w-4 h-4 inline ml-1" />
                إضافة سؤال
              </button>
            </div>
            <div className="space-y-4">
              {formData.questions.map((question, qIndex) => (
                <div key={qIndex} className="border-2 border-gray-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-gray-700">سؤال {qIndex + 1}</span>
                    {formData.questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeQuestion(qIndex)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <FiTrash2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="نص السؤال"
                    value={question.question}
                    onChange={(e) => updateQuestion(qIndex, 'question', e.target.value)}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                  <div className="space-y-2">
                    {question.options.map((option, oIndex) => (
                      <div key={oIndex} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`correct-${qIndex}`}
                          checked={question.correctAnswer === oIndex}
                          onChange={() => updateQuestion(qIndex, 'correctAnswer', oIndex)}
                          className="w-5 h-5 text-primary"
                        />
                        <input
                          type="text"
                          required
                          placeholder={`الخيار ${oIndex + 1}`}
                          value={option}
                          onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                          className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t">
            <button type="submit" className="flex-1 btn-primary">
              حفظ
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAddModal(false);
                setShowEditModal(false);
                setSelectedTest(null);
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
        onClose={() => { setShowDeleteModal(false); setSelectedTest(null); }}
        title="حذف الاختبار"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            هل أنت متأكد من حذف الاختبار <span className="font-bold">{selectedTest?.title}</span>؟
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
              onClick={() => { setShowDeleteModal(false); setSelectedTest(null); }}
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

export default AdminTests;

