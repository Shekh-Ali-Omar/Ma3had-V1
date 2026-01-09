import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBook, FiSearch, FiPlay, FiTrendingUp } from 'react-icons/fi';
import DashboardLayout from '../../../components/DashboardLayout';
import api from '../../../services/api';

const StudentCourses = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    filterCourses();
  }, [searchTerm, courses]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await api.get('/users/profile');
      const enrolledCourses = response.data.user?.enrolledCourses || [];
      setCourses(enrolledCourses);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterCourses = () => {
    let filtered = courses;
    if (searchTerm) {
      filtered = filtered.filter(enrollment =>
        enrollment.course?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        enrollment.course?.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredCourses(filtered);
  };

  return (
    <DashboardLayout userRole="student" user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">دوراتي</h1>
          <p className="text-gray-600">عرض ومتابعة جميع دوراتك المسجلة</p>
        </div>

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

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="text-center py-20">
            <FiBook className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg mb-4">لم تسجل في أي دورة بعد</p>
            <Link to="/courses" className="btn-primary inline-block">
              تصفح الدورات
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((enrollment) => (
              <div key={enrollment.course._id} className="card p-6 hover:shadow-xl transition-shadow">
                {enrollment.course.thumbnail && (
                  <img
                    src={enrollment.course.thumbnail}
                    alt={enrollment.course.title}
                    className="w-full h-48 object-cover rounded-xl mb-4"
                  />
                )}
                <h3 className="font-heading text-xl font-bold mb-2">{enrollment.course.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{enrollment.course.description}</p>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">التقدم</span>
                    <span className="font-semibold text-primary">{enrollment.progress || 0}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-primary to-primary-light h-3 rounded-full transition-all"
                      style={{ width: `${enrollment.progress || 0}%` }}
                    />
                  </div>
                </div>

                <Link
                  to={`/course/${enrollment.course._id}`}
                  className="btn-primary w-full text-center block flex items-center justify-center gap-2"
                >
                  <FiPlay className="w-5 h-5" />
                  متابعة الدورة
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default StudentCourses;

