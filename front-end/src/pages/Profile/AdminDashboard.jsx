import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiBook, FiFileText, FiVideo, FiCheckCircle, FiTrendingUp, FiArrowLeft } from 'react-icons/fi';
import DashboardLayout from '../../components/DashboardLayout';
import api from '../../services/api';

const AdminDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [stats, setStats] = useState({
    users: 0,
    courses: 0,
    books: 0,
    lessons: 0,
    tests: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentUsers, setRecentUsers] = useState([]);
  const [recentCourses, setRecentCourses] = useState([]);

  useEffect(() => {
    fetchStats();
    fetchRecentData();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const [usersRes, coursesRes, booksRes, lessonsRes] = await Promise.all([
        api.get('/users'),
        api.get('/courses'),
        api.get('/books'),
        api.get('/lessons')
      ]);

      const users = usersRes.data.users || [];
      const courses = coursesRes.data.courses || [];
      const books = booksRes.data.books || [];
      const lessons = lessonsRes.data.lessons || [];

      // Count tests
      let testsCount = 0;
      for (const lesson of lessons) {
        try {
          const testRes = await api.get(`/tests/lesson/${lesson._id}`);
          if (testRes.data.tests) {
            testsCount += testRes.data.tests.length;
          }
        } catch (e) {
          // Lesson has no tests
        }
      }

      setStats({
        users: users.length,
        courses: courses.length,
        books: books.length,
        lessons: lessons.length,
        tests: testsCount
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentData = async () => {
    try {
      const [usersRes, coursesRes] = await Promise.all([
        api.get('/users'),
        api.get('/courses')
      ]);
      setRecentUsers((usersRes.data.users || []).slice(0, 5));
      setRecentCourses((coursesRes.data.courses || []).slice(0, 5));
    } catch (error) {
      console.error('Error fetching recent data:', error);
    }
  };

  const statCards = [
    { label: 'المستخدمين', value: stats.users, icon: FiUsers, color: 'from-red-500 to-red-600', link: '/admin/users' },
    { label: 'الدورات', value: stats.courses, icon: FiBook, color: 'from-primary to-primary-dark', link: '/admin/courses' },
    { label: 'الكتب', value: stats.books, icon: FiFileText, color: 'from-secondary to-secondary-dark', link: '/admin/books' },
    { label: 'الدروس', value: stats.lessons, icon: FiVideo, color: 'from-blue-500 to-blue-600', link: '/admin/lessons' },
    { label: 'الاختبارات', value: stats.tests, icon: FiCheckCircle, color: 'from-green-500 to-green-600', link: '/admin/tests' }
  ];

  return (
    <DashboardLayout userRole="admin" user={user}>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">لوحة التحكم - الإدارة</h1>
          <p className="text-gray-600">نظرة عامة على النظام</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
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

        {/* Recent Data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-xl font-bold text-gray-900">المستخدمين الجدد</h2>
              <Link to="/admin/users" className="text-primary hover:text-primary-dark font-semibold text-sm">
                عرض الكل →
              </Link>
            </div>
            {recentUsers.length === 0 ? (
              <p className="text-gray-500 text-center py-8">لا يوجد مستخدمين</p>
            ) : (
              <div className="space-y-3">
                {recentUsers.map((user) => (
                  <div key={user._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-white font-bold">
                        {user.fullName?.charAt(0) || 'U'}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{user.fullName}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">
                      {new Date(user.createdAt).toLocaleDateString('ar-SA')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Courses */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-xl font-bold text-gray-900">الدورات الأخيرة</h2>
              <Link to="/admin/courses" className="text-primary hover:text-primary-dark font-semibold text-sm">
                عرض الكل →
              </Link>
            </div>
            {recentCourses.length === 0 ? (
              <p className="text-gray-500 text-center py-8">لا توجد دورات</p>
            ) : (
              <div className="space-y-3">
                {recentCourses.map((course) => (
                  <div key={course._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      {course.thumbnail && (
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                      )}
                      <div>
                        <p className="font-semibold text-gray-900">{course.title}</p>
                        <p className="text-sm text-gray-500">{course.category}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">
                      {course.enrolledCount || 0} طالب
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/admin/users" className="card p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mb-4">
              <FiUsers className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-2">إدارة المستخدمين</h3>
            <p className="text-gray-600 text-sm">عرض وإدارة جميع المستخدمين في النظام</p>
          </Link>
          <Link to="/admin/courses" className="card p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center mb-4">
              <FiBook className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-2">إدارة الدورات</h3>
            <p className="text-gray-600 text-sm">عرض وإدارة جميع الدورات والدروس</p>
          </Link>
          <Link to="/admin/settings" className="card p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary-dark rounded-xl flex items-center justify-center mb-4">
              <FiTrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-2">الإحصائيات</h3>
            <p className="text-gray-600 text-sm">عرض إحصائيات مفصلة عن النظام</p>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;

