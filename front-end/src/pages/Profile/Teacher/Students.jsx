import { useState, useEffect } from 'react';
import { FiUsers, FiSearch, FiBook, FiTrendingUp } from 'react-icons/fi';
import DashboardLayout from '../../../components/DashboardLayout';
import api from '../../../services/api';

const TeacherStudents = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      fetchStudents();
    }
  }, [selectedCourse]);

  useEffect(() => {
    filterStudents();
  }, [searchTerm, students]);

  const fetchCourses = async () => {
    try {
      const response = await api.get('/courses');
      const allCourses = response.data.courses || [];
      const myCourses = allCourses.filter(course => 
        course.teacher?._id === user._id || course.teacher === user._id
      );
      setCourses(myCourses);
      if (myCourses.length > 0 && !selectedCourse) {
        setSelectedCourse(myCourses[0]._id);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/courses/${selectedCourse}`);
      const course = response.data.course;
      // Get enrolled students
      const enrolledStudents = course.enrolledStudents || [];
      setStudents(enrolledStudents);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterStudents = () => {
    let filtered = students;
    if (searchTerm) {
      filtered = filtered.filter(student =>
        student.user?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.user?.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredStudents(filtered);
  };

  return (
    <DashboardLayout userRole="teacher" user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">الطلاب</h1>
          <p className="text-gray-600">عرض طلابك وتقدمهم في الدورات</p>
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
                {courses.map((course) => (
                  <option key={course._id} value={course._id}>
                    {course.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="relative">
              <FiSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="ابحث عن طالب..."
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
            <FiBook className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">اختر دورة لعرض الطلاب</p>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="text-center py-20">
            <FiUsers className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">لا يوجد طلاب مسجلين في هذه الدورة</p>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-primary to-primary-light text-white">
                  <tr>
                    <th className="px-6 py-4 text-right font-bold">الطالب</th>
                    <th className="px-6 py-4 text-right font-bold">البريد الإلكتروني</th>
                    <th className="px-6 py-4 text-right font-bold">التقدم</th>
                    <th className="px-6 py-4 text-right font-bold">تاريخ التسجيل</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredStudents.map((enrollment) => (
                    <tr key={enrollment._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3 space-x-reverse">
                          <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-white font-bold">
                            {enrollment.user?.fullName?.charAt(0) || 'U'}
                          </div>
                          <span className="font-semibold text-gray-900">{enrollment.user?.fullName || 'غير معروف'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{enrollment.user?.email || '-'}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-primary to-primary-light h-2 rounded-full transition-all"
                              style={{ width: `${enrollment.progress || 0}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-gray-700 min-w-[3rem]">{enrollment.progress || 0}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {enrollment.enrolledAt ? new Date(enrollment.enrolledAt).toLocaleDateString('ar-SA') : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default TeacherStudents;

