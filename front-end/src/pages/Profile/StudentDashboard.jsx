import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBook, FiCheckCircle, FiVideo, FiTrendingUp, FiBell, FiBarChart2 } from 'react-icons/fi';
import DashboardLayout from '../../components/DashboardLayout';
import api from '../../services/api';

const StudentDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [stats, setStats] = useState({
    courses: 0,
    completedLessons: 0,
    tests: 0,
    averageProgress: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentCourses, setRecentCourses] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [profileRes, notificationsRes] = await Promise.all([
        api.get('/users/profile'),
        api.get('/users/notifications')
      ]);

      const enrolledCourses = profileRes.data.user?.enrolledCourses || [];
      setRecentCourses(enrolledCourses.slice(0, 5));
      setNotifications(notificationsRes.data.notifications?.slice(0, 5) || []);

      let completedLessons = 0;
      let totalProgress = 0;
      let testsCount = 0;

      for (const enrollment of enrolledCourses) {
        if (enrollment.progress) {
          totalProgress += enrollment.progress;
        }
        // Count completed lessons (simplified - you may need to fetch actual lesson completion data)
        if (enrollment.course?.lessons) {
          completedLessons += Math.round((enrollment.progress / 100) * enrollment.course.lessons.length);
        }
      }

      setStats({
        courses: enrolledCourses.length,
        completedLessons,
        tests: testsCount,
        averageProgress: enrolledCourses.length > 0 ? Math.round(totalProgress / enrolledCourses.length) : 0
      });
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'الدورات المسجلة', value: stats.courses, icon: FiBook, color: 'from-primary to-primary-dark', link: '/student/courses' },
    { label: 'الدروس المكتملة', value: stats.completedLessons, icon: FiVideo, color: 'from-green-500 to-green-600', link: '/student/lessons' },
    { label: 'الاختبارات', value: stats.tests, icon: FiCheckCircle, color: 'from-blue-500 to-blue-600', link: '/student/tests' },
    { label: 'متوسط التقدم', value: `${stats.averageProgress}%`, icon: FiTrendingUp, color: 'from-secondary to-secondary-dark', link: '/student/progress' }
  ];

  return (
    <DashboardLayout userRole="student" user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">لوحة التحكم</h1>
          <p className="text-gray-600">نظرة عامة على تقدمك في التعلم</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Link
                key={index}
                to={stat.link}
                className="card p-6 hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
                <p className="text-3xl font-heading font-bold text-gray-900">
                  {loading ? '...' : stat.value}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-xl font-bold text-gray-900">دوراتي الأخيرة</h2>
              <Link to="/student/courses" className="text-primary hover:text-primary-dark font-semibold text-sm">
                عرض الكل →
              </Link>
            </div>
            {recentCourses.length === 0 ? (
              <p className="text-gray-500 text-center py-8">لم تسجل في أي دورة بعد</p>
            ) : (
              <div className="space-y-3">
                {recentCourses.map((enrollment) => (
                  <Link
                    key={enrollment.course._id}
                    to={`/course/${enrollment.course._id}`}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-3 space-x-reverse flex-1">
                      {enrollment.course.thumbnail && (
                        <img
                          src={enrollment.course.thumbnail}
                          alt={enrollment.course.title}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                      )}
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{enrollment.course.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-primary to-primary-light h-2 rounded-full transition-all"
                              style={{ width: `${enrollment.progress || 0}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-gray-600">{enrollment.progress || 0}%</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-xl font-bold text-gray-900">الإشعارات الأخيرة</h2>
              <Link to="/student/notifications" className="text-primary hover:text-primary-dark font-semibold text-sm">
                عرض الكل →
              </Link>
            </div>
            {notifications.length === 0 ? (
              <p className="text-gray-500 text-center py-8">لا توجد إشعارات</p>
            ) : (
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div
                    key={notification._id}
                    className={`p-3 rounded-lg ${
                      !notification.isRead ? 'bg-gradient-to-r from-primary/5 to-primary/10 border-2 border-primary' : 'bg-gray-50'
                    }`}
                  >
                    <h4 className="font-semibold text-gray-900 mb-1">{notification.title}</h4>
                    <p className="text-sm text-gray-600 line-clamp-2">{notification.message}</p>
                    <p className="text-xs text-gray-400 mt-2">
                      {new Date(notification.createdAt).toLocaleDateString('ar-SA')}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/student/courses" className="card p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center mb-4">
              <FiBook className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-2">دوراتي</h3>
            <p className="text-gray-600 text-sm">عرض ومتابعة جميع دوراتك</p>
          </Link>
          <Link to="/student/progress" className="card p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary-dark rounded-xl flex items-center justify-center mb-4">
              <FiBarChart2 className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-2">التقدم</h3>
            <p className="text-gray-600 text-sm">عرض إحصائيات تقدمك</p>
          </Link>
          <Link to="/student/profile" className="card p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4">
              <FiTrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-2">الملف الشخصي</h3>
            <p className="text-gray-600 text-sm">تحديث معلوماتك الشخصية</p>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;

