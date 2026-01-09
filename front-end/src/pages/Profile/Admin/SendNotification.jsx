import { useState, useEffect } from 'react';
import { FiSend, FiUsers, FiUser, FiAlertCircle } from 'react-icons/fi';
import DashboardLayout from '../../../components/DashboardLayout';
import Modal from '../../../components/Modal';
import api from '../../../services/api';

const SendNotification = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'info',
    priority: 'medium',
    targetType: 'all',
    targetRole: '',
    targetUser: '',
    link: ''
  });
  const [users, setUsers] = useState([]);
  const [sending, setSending] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (formData.targetType === 'user') {
      fetchUsers();
    }
  }, [formData.targetType]);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data.users || []);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const response = await api.post('/notifications', formData);
      alert(`تم إرسال الإشعار بنجاح إلى ${response.data.count} مستخدم`);
      setFormData({
        title: '',
        message: '',
        type: 'info',
        priority: 'medium',
        targetType: 'all',
        targetRole: '',
        targetUser: '',
        link: ''
      });
    } catch (error) {
      console.error('Error sending notification:', error);
      const errorMessage = error.response?.data?.message || 'حدث خطأ أثناء إرسال الإشعار';
      alert(errorMessage);
    } finally {
      setSending(false);
    }
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: 'bg-gray-100 text-gray-800',
      medium: 'bg-blue-100 text-blue-800',
      high: 'bg-orange-100 text-orange-800',
      urgent: 'bg-red-100 text-red-800'
    };
    return colors[priority] || colors.medium;
  };

  const getTypeColor = (type) => {
    const colors = {
      info: 'bg-blue-100 text-blue-800',
      success: 'bg-green-100 text-green-800',
      warning: 'bg-yellow-100 text-yellow-800',
      error: 'bg-red-100 text-red-800',
      course: 'bg-purple-100 text-purple-800',
      test: 'bg-indigo-100 text-indigo-800',
      general: 'bg-gray-100 text-gray-800'
    };
    return colors[type] || colors.info;
  };

  return (
    <DashboardLayout userRole="admin" user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">إرسال إشعار</h1>
          <p className="text-gray-600">إرسال إشعارات للمستخدمين</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="card p-6">
            <h3 className="font-heading text-xl font-bold text-gray-900 mb-4">معلومات الإشعار</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  عنوان الإشعار <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  placeholder="مثل: دورة جديدة متاحة"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  موضوع الإشعار <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  rows="5"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  placeholder="اكتب محتوى الإشعار هنا..."
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">نوع الإشعار</label>
                  <select
                    value={formData.type}
                    onChange={(e) => handleChange('type', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="info">معلومات</option>
                    <option value="success">نجاح</option>
                    <option value="warning">تحذير</option>
                    <option value="error">خطأ</option>
                    <option value="course">دورة</option>
                    <option value="test">اختبار</option>
                    <option value="general">عام</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">أهمية الإشعار</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => handleChange('priority', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="low">منخفضة</option>
                    <option value="medium">متوسطة</option>
                    <option value="high">عالية</option>
                    <option value="urgent">عاجلة</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">رابط (اختياري)</label>
                <input
                  type="url"
                  value={formData.link}
                  onChange={(e) => handleChange('link', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  placeholder="https://example.com"
                />
              </div>
            </div>
          </div>

          {/* Target Selection */}
          <div className="card p-6">
            <h3 className="font-heading text-xl font-bold text-gray-900 mb-4">المستلمون</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  نوع المستلمين <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                    formData.targetType === 'all' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'
                  }`}>
                    <input
                      type="radio"
                      name="targetType"
                      value="all"
                      checked={formData.targetType === 'all'}
                      onChange={(e) => handleChange('targetType', e.target.value)}
                      className="w-5 h-5 text-primary"
                    />
                    <FiUsers className="w-6 h-6 text-primary" />
                    <span className="font-semibold">الجميع</span>
                  </label>
                  <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                    formData.targetType === 'role' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'
                  }`}>
                    <input
                      type="radio"
                      name="targetType"
                      value="role"
                      checked={formData.targetType === 'role'}
                      onChange={(e) => handleChange('targetType', e.target.value)}
                      className="w-5 h-5 text-primary"
                    />
                    <FiUsers className="w-6 h-6 text-primary" />
                    <span className="font-semibold">فئة معينة</span>
                  </label>
                  <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                    formData.targetType === 'user' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'
                  }`}>
                    <input
                      type="radio"
                      name="targetType"
                      value="user"
                      checked={formData.targetType === 'user'}
                      onChange={(e) => handleChange('targetType', e.target.value)}
                      className="w-5 h-5 text-primary"
                    />
                    <FiUser className="w-6 h-6 text-primary" />
                    <span className="font-semibold">شخص معين</span>
                  </label>
                </div>
              </div>

              {formData.targetType === 'role' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">اختر الفئة</label>
                  <select
                    required={formData.targetType === 'role'}
                    value={formData.targetRole}
                    onChange={(e) => handleChange('targetRole', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="">اختر الفئة</option>
                    <option value="admin">مدير</option>
                    <option value="teacher">معلم</option>
                    <option value="student">طالب</option>
                    <option value="guest">زائر</option>
                  </select>
                </div>
              )}

              {formData.targetType === 'user' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">اختر المستخدم</label>
                  <select
                    required={formData.targetType === 'user'}
                    value={formData.targetUser}
                    onChange={(e) => handleChange('targetUser', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="">اختر المستخدم</option>
                    {users.map((u) => (
                      <option key={u._id} value={u._id}>
                        {u.fullName} ({u.email}) - {u.role === 'admin' ? 'مدير' : u.role === 'teacher' ? 'معلم' : u.role === 'student' ? 'طالب' : 'زائر'}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Preview */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading text-xl font-bold text-gray-900">معاينة الإشعار</h3>
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="text-primary hover:text-primary-dark font-semibold"
              >
                {showPreview ? 'إخفاء' : 'عرض'}
              </button>
            </div>
            {showPreview && (
              <div className={`p-4 rounded-xl border-2 ${
                formData.type === 'error' ? 'border-red-300 bg-red-50' :
                formData.type === 'warning' ? 'border-yellow-300 bg-yellow-50' :
                formData.type === 'success' ? 'border-green-300 bg-green-50' :
                'border-blue-300 bg-blue-50'
              }`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-lg">{formData.title || 'عنوان الإشعار'}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getPriorityColor(formData.priority)}`}>
                      {formData.priority === 'low' ? 'منخفضة' : formData.priority === 'medium' ? 'متوسطة' : formData.priority === 'high' ? 'عالية' : 'عاجلة'}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getTypeColor(formData.type)}`}>
                      {formData.type === 'info' ? 'معلومات' : formData.type === 'success' ? 'نجاح' : formData.type === 'warning' ? 'تحذير' : formData.type === 'error' ? 'خطأ' : formData.type === 'course' ? 'دورة' : formData.type === 'test' ? 'اختبار' : 'عام'}
                    </span>
                  </div>
                </div>
                <p className="text-gray-700 mb-2">{formData.message || 'محتوى الإشعار...'}</p>
                {formData.link && (
                  <a href={formData.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                    {formData.link}
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="card p-6">
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={sending}
                className="btn-primary flex items-center gap-2 flex-1"
              >
                <FiSend className="w-5 h-5" />
                {sending ? 'جاري الإرسال...' : 'إرسال الإشعار'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default SendNotification;

