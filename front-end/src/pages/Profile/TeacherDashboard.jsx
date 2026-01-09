import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBook, FiUsers, FiVideo, FiCheckCircle, FiTrendingUp, FiBarChart2 } from 'react-icons/fi';
import DashboardLayout from '../../components/DashboardLayout';
import api from '../../services/api';

const TeacherDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [stats, setStats] = useState({
    courses: 0,
    students: 0,
    lessons: 0,
    tests: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentCourses, setRecentCourses] = useState([]);

  useEffect(() => {
    fetchStats();
    fetchRecentCourses();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const [coursesRes, lessonsRes] = await Promise.all([
        api.get('/courses'),
        api.get('/lessons')
      ]);

      const allCourses = coursesRes.data.courses || [];
      const allLessons = lessonsRes.data.lessons || [];
      
      // Filter by current teacher
      const myCourses = allCourses.filter(course => 
        course.teacher?._id === user._id || course.teacher === user._id
      );
      const myLessons = allLessons.filter(lesson => 
        lesson.course?.teacher?._id === user._id || lesson.course?.teacher === user._id
      );

      // Count students
      let studentsCount = 0;
      myCourses.forEach(course => {
        studentsCount += course.enrolledCount || 0;
      });

      // Count tests
      let testsCount = 0;
      for (const lesson of myLessons) {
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
        courses: myCourses.length,
        students: studentsCount,
        lessons: myLessons.length,
        tests: testsCount
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentCourses = async () => {
    try {
      const response = await api.get('/courses');
      const allCourses = response.data.courses || [];
      const myCourses = allCourses
        .filter(course => course.teacher?._id === user._id || course.teacher === user._id)
        .slice(0, 5);
      setRecentCourses(myCourses);
    } catch (error) {
      console.error('Error fetching recent courses:', error);
    }
  };

  const statCards = [
    { label: 'الدورات', value: stats.courses, icon: FiBook, color: 'from-primary to-primary-dark', link: '/teacher/courses' },
    { label: 'الطلاب', value: stats.students, icon: FiUsers, color: 'from-blue-500 to-blue-600', link: '/teacher/students' },
    { label: 'الدروس', value: stats.lessons, icon: FiVideo, color: 'from-green-500 to-green-600', link: '/teacher/lessons' },
    { label: 'الاختبارات', value: stats.tests, icon: FiCheckCircle, color: 'from-secondary to-secondary-dark', link: '/teacher/tests' }
  ];

  return (
    <DashboardLayout userRole="teacher" user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">لوحة التحكم - المعلم</h1>
          <p className="text-gray-600">نظرة عامة على دوراتك وطلابك</p>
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
              <Link to="/teacher/courses" className="text-primary hover:text-primary-dark font-semibold text-sm">
                عرض الكل →
              </Link>
            </div>
            {recentCourses.length === 0 ? (
              <p className="text-gray-500 text-center py-8">لا توجد دورات</p>
            ) : (
              <div className="space-y-3">
                {recentCourses.map((course) => (
                  <Link
                    key={course._id}
                    to={`/course/${course._id}`}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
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
                        <p className="text-sm text-gray-500">{course.enrolledCount || 0} طالب</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-xl font-bold text-gray-900">إحصائيات سريعة</h2>
              <Link to="/teacher/analytics" className="text-primary hover:text-primary-dark font-semibold text-sm">
                عرض التفاصيل →
              </Link>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg">
                <span className="text-gray-700 font-semibold">متوسط عدد الطلاب</span>
                <span className="text-2xl font-bold text-primary">
                  {stats.courses > 0 ? Math.round(stats.students / stats.courses) : 0}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gradient-to-r from-secondary/5 to-secondary/10 rounded-lg">
                <span className="text-gray-700 font-semibold">متوسط الدروس لكل دورة</span>
                <span className="text-2xl font-bold text-secondary">
                  {stats.courses > 0 ? Math.round(stats.lessons / stats.courses) : 0}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/teacher/courses" className="card p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center mb-4">
              <FiBook className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-2">إدارة الدورات</h3>
            <p className="text-gray-600 text-sm">عرض وإدارة جميع دوراتك</p>
          </Link>
          <Link to="/teacher/students" className="card p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
              <FiUsers className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-2">إدارة الطلاب</h3>
            <p className="text-gray-600 text-sm">عرض طلابك وتقدمهم</p>
          </Link>
          <Link to="/teacher/analytics" className="card p-6 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary-dark rounded-xl flex items-center justify-center mb-4">
              <FiBarChart2 className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-2">الإحصائيات</h3>
            <p className="text-gray-600 text-sm">عرض إحصائيات مفصلة</p>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TeacherDashboard;

