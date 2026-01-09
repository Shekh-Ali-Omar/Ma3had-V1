import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiSearch, FiClock, FiTrendingUp } from 'react-icons/fi';
import DashboardLayout from '../../../components/DashboardLayout';
import api from '../../../services/api';

const StudentTests = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [tests, setTests] = useState([]);
  const [filteredTests, setFilteredTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchTests();
  }, []);

  useEffect(() => {
    filterTests();
  }, [searchTerm, tests]);

  const fetchTests = async () => {
    try {
      setLoading(true);
      // Get user's enrolled courses
      const profileRes = await api.get('/users/profile');
      const enrolledCourses = profileRes.data.user?.enrolledCourses || [];
      
      // Get lessons from courses and then tests
      const allTests = [];
      for (const enrollment of enrolledCourses) {
        try {
          const playlistRes = await api.get(`/courses/${enrollment.course._id}/playlist`);
          const lessons = playlistRes.data.lessons || [];
          
          for (const lesson of lessons) {
            try {
              const testRes = await api.get(`/tests/lesson/${lesson._id}`);
              if (testRes.data.tests) {
                allTests.push(...testRes.data.tests.map(test => ({
                  ...test,
                  course: enrollment.course,
                  lesson
                })));
              }
            } catch (e) {
              // Lesson has no tests
            }
          }
        } catch (e) {
          // Error fetching playlist
        }
      }
      
      setTests(allTests);
    } catch (error) {
      console.error('Error fetching tests:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterTests = () => {
    let filtered = tests;
    if (searchTerm) {
      filtered = filtered.filter(test =>
        test.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        test.lesson?.title?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredTests(filtered);
  };

  const getStatusBadge = (test) => {
    if (test.submitted) {
      const score = test.score || 0;
      const passed = score >= (test.passingScore || 60);
      return (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          passed ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {passed ? 'نجح' : 'رسب'} - {score}%
        </span>
      );
    }
    return (
      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
        لم يتم الحل
      </span>
    );
  };

  return (
    <DashboardLayout userRole="student" user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">اختباراتي</h1>
          <p className="text-gray-600">عرض وحل جميع اختباراتك</p>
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
            <p className="text-gray-600 text-lg">لا توجد اختبارات متاحة</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTests.map((test) => (
              <div key={test._id} className="card p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-heading text-lg font-bold text-gray-900">{test.title}</h3>
                      {getStatusBadge(test)}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{test.lesson?.title} - {test.course?.title}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <FiCheckCircle className="w-4 h-4" />
                        {test.questions?.length || 0} سؤال
                      </span>
                      <span className="flex items-center gap-1">
                        <FiClock className="w-4 h-4" />
                        {test.duration || 30} دقيقة
                      </span>
                      <span className="flex items-center gap-1">
                        <FiTrendingUp className="w-4 h-4" />
                        درجة النجاح: {test.passingScore || 60}%
                      </span>
                    </div>
                  </div>
                  <Link
                    to={`/test/${test._id}`}
                    className="btn-primary flex items-center gap-2"
                  >
                    {test.submitted ? 'مراجعة' : 'بدء الاختبار'}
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

export default StudentTests;

