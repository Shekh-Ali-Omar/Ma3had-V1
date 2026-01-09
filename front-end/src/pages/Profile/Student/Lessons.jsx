import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiVideo, FiSearch, FiCheckCircle, FiPlay } from 'react-icons/fi';
import DashboardLayout from '../../../components/DashboardLayout';
import api from '../../../services/api';

const StudentLessons = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [lessons, setLessons] = useState([]);
  const [filteredLessons, setFilteredLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      fetchLessons();
    }
  }, [selectedCourse]);

  useEffect(() => {
    filterLessons();
  }, [searchTerm, lessons]);

  const fetchCourses = async () => {
    try {
      const response = await api.get('/users/profile');
      const enrolledCourses = response.data.user?.enrolledCourses || [];
      setCourses(enrolledCourses);
      if (enrolledCourses.length > 0 && !selectedCourse) {
        setSelectedCourse(enrolledCourses[0].course._id);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const fetchLessons = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/courses/${selectedCourse}/playlist`);
      setLessons(response.data.lessons || []);
    } catch (error) {
      console.error('Error fetching lessons:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterLessons = () => {
    let filtered = lessons;
    if (searchTerm) {
      filtered = filtered.filter(lesson =>
        lesson.title?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredLessons(filtered);
  };

  return (
    <DashboardLayout userRole="student" user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">دروسي</h1>
          <p className="text-gray-600">عرض ومتابعة جميع دروسك</p>
        </div>

        <div className="card p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">اختر الدورة</label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="">اختر الدورة</option>
                {courses.map((enrollment) => (
                  <option key={enrollment.course._id} value={enrollment.course._id}>
                    {enrollment.course.title}
                  </option>
                ))}
              </select>
            </div>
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
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : !selectedCourse ? (
          <div className="text-center py-20">
            <FiVideo className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">اختر دورة لعرض الدروس</p>
          </div>
        ) : filteredLessons.length === 0 ? (
          <div className="text-center py-20">
            <FiVideo className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">لا توجد دروس في هذه الدورة</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredLessons.map((lesson, index) => (
              <div key={lesson._id} className="card p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-lg font-bold text-gray-900 mb-1">{lesson.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-1">{lesson.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <FiVideo className="w-4 h-4" />
                          {lesson.type === 'video' ? 'فيديو' : lesson.type === 'audio' ? 'صوتي' : 'نصي'}
                        </span>
                        {lesson.duration && <span>{lesson.duration} دقيقة</span>}
                      </div>
                    </div>
                    {lesson.isCompleted && (
                      <div className="flex items-center gap-2 text-green-600">
                        <FiCheckCircle className="w-6 h-6" />
                        <span className="font-semibold">مكتمل</span>
                      </div>
                    )}
                  </div>
                  <Link
                    to={`/course/${selectedCourse}?lesson=${lesson._id}`}
                    className="btn-primary flex items-center gap-2"
                  >
                    <FiPlay className="w-5 h-5" />
                    {lesson.isCompleted ? 'مراجعة' : 'مشاهدة'}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default StudentLessons;

