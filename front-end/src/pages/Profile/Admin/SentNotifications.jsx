import { useState, useEffect } from 'react';
import { FiBell, FiEye, FiUsers, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import DashboardLayout from '../../../components/DashboardLayout';
import Modal from '../../../components/Modal';
import api from '../../../services/api';

const SentNotifications = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [showViewsModal, setShowViewsModal] = useState(false);
  const [views, setViews] = useState([]);
  const [loadingViews, setLoadingViews] = useState(false);

  useEffect(() => {
    fetchSentNotifications();
  }, []);

  const fetchSentNotifications = async () => {
    try {
      setLoading(true);
      const response = await api.get('/notifications/sent');
      setNotifications(response.data.notifications || []);
    } catch (error) {
      console.error('Error fetching sent notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchViews = async (notificationId) => {
    try {
      setLoadingViews(true);
      const response = await api.get(`/notifications/${notificationId}/views`);
      setViews(response.data.views || []);
      setShowViewsModal(true);
    } catch (error) {
      console.error('Error fetching views:', error);
      alert('حدث خطأ أثناء جلب المشاهدات');
    } finally {
      setLoadingViews(false);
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

  const getTargetTypeLabel = (targetType, targetRole) => {
    if (targetType === 'all') return 'الجميع';
    if (targetType === 'role') {
      const roles = {
        admin: 'المديرين',
        teacher: 'المعلمين',
        student: 'الطلاب',
        guest: 'الزوار'
      };
      return roles[targetRole] || targetRole;
    }
    return 'مستخدم محدد';
  };

  return (
    <DashboardLayout userRole="admin" user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">الإشعارات المرسلة</h1>
          <p className="text-gray-600">عرض جميع الإشعارات التي قمت بإرسالها</p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-20">
            <FiBell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">لا توجد إشعارات مرسلة</p>
          </div>
        ) : (
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div key={notification._id} className="card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="font-heading text-xl font-bold text-gray-900">
                        {notification.title}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityColor(notification.priority)}`}>
                        {notification.priority === 'low' ? 'منخفضة' : notification.priority === 'medium' ? 'متوسطة' : notification.priority === 'high' ? 'عالية' : 'عاجلة'}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(notification.type)}`}>
                        {notification.type === 'info' ? 'معلومات' : notification.type === 'success' ? 'نجاح' : notification.type === 'warning' ? 'تحذير' : notification.type === 'error' ? 'خطأ' : notification.type === 'course' ? 'دورة' : notification.type === 'test' ? 'اختبار' : 'عام'}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{notification.message}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500 flex-wrap">
                      <div className="flex items-center gap-1">
                        <FiUsers className="w-4 h-4" />
                        <span>المستلمون: {getTargetTypeLabel(notification.targetType, notification.targetRole)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>إجمالي المرسل: {notification.totalCount}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiCheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-green-600">مقروء: {notification.viewedCount}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiXCircle className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-400">غير مقروء: {notification.totalCount - notification.viewedCount}</span>
                      </div>
                      <span>
                        {new Date(notification.createdAt).toLocaleString('ar-SA')}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedNotification(notification);
                      fetchViews(notification._id);
                    }}
                    className="p-3 text-primary hover:bg-primary hover:text-white rounded-xl transition-colors"
                    title="عرض المشاهدات"
                  >
                    <FiEye className="w-5 h-5" />
                  </button>
                </div>

                {/* Recipients List */}
                <div className="mt-4 pt-4 border-t">
                  <h4 className="font-semibold text-gray-700 mb-2">المستلمون:</h4>
                  <div className="flex flex-wrap gap-2">
                    {notification.recipients.slice(0, 10).map((recipient, index) => (
                      <div
                        key={index}
                        className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                          recipient.isRead
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {recipient.user?.fullName || 'مستخدم'}
                        {recipient.isRead ? (
                          <FiCheckCircle className="w-3 h-3" />
                        ) : (
                          <FiXCircle className="w-3 h-3" />
                        )}
                      </div>
                    ))}
                    {notification.recipients.length > 10 && (
                      <div className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
                        +{notification.recipients.length - 10} آخرين
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Views Modal */}
      <Modal
        isOpen={showViewsModal}
        onClose={() => {
          setShowViewsModal(false);
          setSelectedNotification(null);
          setViews([]);
        }}
        title="مشاهدات الإشعار"
        size="lg"
      >
        {loadingViews ? (
          <div className="text-center py-10">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {selectedNotification && (
              <div className="bg-gray-50 p-4 rounded-xl mb-4">
                <h4 className="font-bold text-gray-900 mb-2">{selectedNotification.title}</h4>
                <p className="text-gray-600 text-sm mb-2">{selectedNotification.message}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span>إجمالي المرسل: {views.length}</span>
                  <span className="text-green-600">
                    مقروء: {views.filter(v => v.isRead).length}
                  </span>
                  <span className="text-gray-400">
                    غير مقروء: {views.filter(v => !v.isRead).length}
                  </span>
                </div>
              </div>
            )}

            {views.length === 0 ? (
              <p className="text-center text-gray-600 py-10">لا توجد مشاهدات</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {views.map((view, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border-2 ${
                      view.isRead
                        ? 'border-green-200 bg-green-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-white font-bold">
                          {view.user?.fullName?.charAt(0) || 'U'}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">
                            {view.user?.fullName || 'مستخدم'}
                          </p>
                          <p className="text-sm text-gray-500">
                            {view.user?.email} - {view.user?.role === 'admin' ? 'مدير' : view.user?.role === 'teacher' ? 'معلم' : view.user?.role === 'student' ? 'طالب' : 'زائر'}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        {view.isRead ? (
                          <div className="flex items-center gap-2 text-green-600">
                            <FiCheckCircle className="w-5 h-5" />
                            <span className="text-sm font-semibold">مقروء</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-gray-400">
                            <FiXCircle className="w-5 h-5" />
                            <span className="text-sm font-semibold">غير مقروء</span>
                          </div>
                        )}
                        {view.readAt && (
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(view.readAt).toLocaleString('ar-SA')}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default SentNotifications;

