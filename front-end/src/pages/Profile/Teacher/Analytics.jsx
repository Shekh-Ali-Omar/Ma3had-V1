import { useState, useEffect } from 'react';
import { FiBarChart2, FiTrendingUp, FiUsers, FiBook } from 'react-icons/fi';
import DashboardLayout from '../../../components/DashboardLayout';
import api from '../../../services/api';

const TeacherAnalytics = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalCourses: 0,
    totalLessons: 0,
    averageProgress: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const [coursesRes, lessonsRes] = await Promise.all([
        api.get('/courses'),
        api.get('/lessons')
      ]);

      const allCourses = coursesRes.data.courses || [];
      const allLessons = lessonsRes.data.lessons || [];
      
      const myCourses = allCourses.filter(course => 
        course.teacher?._id === user._id || course.teacher === user._id
      );
      const myLessons = allLessons.filter(lesson => 
        lesson.course?.teacher?._id === user._id || lesson.course?.teacher === user._id
      );

      let totalStudents = 0;
      let totalProgress = 0;
      let progressCount = 0;

      for (const course of myCourses) {
        try {
          const courseRes = await api.get(`/courses/${course._id}`);
          const enrolledStudents = courseRes.data.course?.enrolledStudents || [];
          totalStudents += enrolledStudents.length;
          
          enrolledStudents.forEach(enrollment => {
            if (enrollment.progress) {
              totalProgress += enrollment.progress;
              progressCount++;
            }
          });
        } catch (e) {
          // Course not found or error
        }
      }

      setStats({
        totalStudents,
        totalCourses: myCourses.length,
        totalLessons: myLessons.length,
        averageProgress: progressCount > 0 ? Math.round(totalProgress / progressCount) : 0
      });
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout userRole="teacher" user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">الإحصائيات</h1>
          <p className="text-gray-600">نظرة شاملة على أداء دوراتك</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-lg">
                <FiUsers className="w-7 h-7 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-2">إجمالي الطلاب</p>
            <p className="text-3xl font-heading font-bold text-gray-900">
              {loading ? '...' : stats.totalStudents}
            </p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <FiBook className="w-7 h-7 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-2">إجمالي الدورات</p>
            <p className="text-3xl font-heading font-bold text-gray-900">
              {loading ? '...' : stats.totalCourses}
            </p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <FiBarChart2 className="w-7 h-7 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-2">إجمالي الدروس</p>
            <p className="text-3xl font-heading font-bold text-gray-900">
              {loading ? '...' : stats.totalLessons}
            </p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-secondary to-secondary-dark rounded-xl flex items-center justify-center shadow-lg">
                <FiTrendingUp className="w-7 h-7 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-2">متوسط التقدم</p>
            <p className="text-3xl font-heading font-bold text-gray-900">
              {loading ? '...' : `${stats.averageProgress}%`}
            </p>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="font-heading text-xl font-bold text-gray-900 mb-4">ملخص الأداء</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="text-gray-700 font-semibold">متوسط عدد الطلاب لكل دورة</span>
              <span className="text-2xl font-bold text-primary">
                {stats.totalCourses > 0 ? Math.round(stats.totalStudents / stats.totalCourses) : 0}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="text-gray-700 font-semibold">متوسط عدد الدروس لكل دورة</span>
              <span className="text-2xl font-bold text-secondary">
                {stats.totalCourses > 0 ? Math.round(stats.totalLessons / stats.totalCourses) : 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TeacherAnalytics;

