import { useState, useEffect } from 'react';
import { FiTrendingUp, FiBook, FiCheckCircle, FiBarChart2 } from 'react-icons/fi';
import DashboardLayout from '../../../components/DashboardLayout';
import api from '../../../services/api';

const StudentProgress = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [progress, setProgress] = useState([]);
  const [stats, setStats] = useState({
    totalCourses: 0,
    completedCourses: 0,
    totalLessons: 0,
    completedLessons: 0,
    averageProgress: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      setLoading(true);
      const response = await api.get('/users/profile');
      const enrolledCourses = response.data.user?.enrolledCourses || [];
      
      let totalLessons = 0;
      let completedLessons = 0;
      let totalProgress = 0;

      const progressData = [];
      for (const enrollment of enrolledCourses) {
        try {
          const playlistRes = await api.get(`/courses/${enrollment.course._id}/playlist`);
          const lessons = playlistRes.data.lessons || [];
          const completed = lessons.filter(l => l.isCompleted).length;
          
          totalLessons += lessons.length;
          completedLessons += completed;
          totalProgress += enrollment.progress || 0;

          progressData.push({
            course: enrollment.course,
            progress: enrollment.progress || 0,
            totalLessons: lessons.length,
            completedLessons: completed
          });
        } catch (e) {
          // Error fetching playlist
        }
      }

      setProgress(progressData);
      setStats({
        totalCourses: enrolledCourses.length,
        completedCourses: progressData.filter(p => p.progress === 100).length,
        totalLessons,
        completedLessons,
        averageProgress: enrolledCourses.length > 0 ? Math.round(totalProgress / enrolledCourses.length) : 0
      });
    } catch (error) {
      console.error('Error fetching progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'الدورات المسجلة', value: stats.totalCourses, icon: FiBook, color: 'from-primary to-primary-dark' },
    { label: 'الدورات المكتملة', value: stats.completedCourses, icon: FiCheckCircle, color: 'from-green-500 to-green-600' },
    { label: 'الدروس المكتملة', value: `${stats.completedLessons}/${stats.totalLessons}`, icon: FiBarChart2, color: 'from-blue-500 to-blue-600' },
    { label: 'متوسط التقدم', value: `${stats.averageProgress}%`, icon: FiTrendingUp, color: 'from-secondary to-secondary-dark' }
  ];

  return (
    <DashboardLayout userRole="student" user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">التقدم</h1>
          <p className="text-gray-600">نظرة شاملة على تقدمك في التعلم</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
                <p className="text-3xl font-heading font-bold text-gray-900">
                  {loading ? '...' : stat.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="card p-6">
          <h2 className="font-heading text-xl font-bold text-gray-900 mb-6">التقدم في الدورات</h2>
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : progress.length === 0 ? (
            <p className="text-gray-500 text-center py-8">لا يوجد تقدم مسجل</p>
          ) : (
            <div className="space-y-6">
              {progress.map((item) => (
                <div key={item.course._id} className="border-b pb-6 last:border-0">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-gray-900 mb-1">{item.course.title}</h3>
                      <p className="text-sm text-gray-600">
                        {item.completedLessons} من {item.totalLessons} درس مكتمل
                      </p>
                    </div>
                    <span className="text-2xl font-bold text-primary">{item.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-gradient-to-r from-primary to-primary-light h-4 rounded-full transition-all"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentProgress;

